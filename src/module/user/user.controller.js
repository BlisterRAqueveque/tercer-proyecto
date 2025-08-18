import { request, response } from 'express';
import * as bcrypt from 'bcrypt';
import AppDatasource from '../../providers/datasource.provider.js';
import jwt from 'jsonwebtoken';
import { envs } from '../../configuration/envs.js';

const repo = AppDatasource.getRepository('User');

const register = async (req = request, res = response) => {
  const { password, ...user } = req.body;

  const hashPassword = await bcrypt.hash(password, 12);

  try {
    const newUser = await repo.save({ ...user, password: hashPassword });
    res.status(201).json({
      ok: true,
      user: { ...newUser, password: '***' },
      message: 'User created',
    });
  } catch (error) {
    res
      .status(400)
      .json({ ok: false, error, message: "User can't be created" });
  }
};

const login = async (req = request, res = response) => {
  const { username, password } = req.body;
  const user = await repo.findOne({ where: { username } });

  if (!user) {
    res.status(404).json('User not found');
    return;
  }
  //# Acá comparamos la contraseña no hasheada con la que esta almacenada en la base de datos:
  const isPassword = await bcrypt.compare(password, user.password);

  if (!isPassword) {
    res.status(401).json('Wrong password');
    return;
  }

  /**
   ** Para crear el token, JWT requiere 3 cosas, donde 2 son obligatorias:
    1. Un payload (información del usuario, por ejemplo)
    2. Una seed secreta para armar la firma
    3. Opciones adicionales
   */
  //* 1.
  const payload = { id: user.id, username: user.username };

  const token = jwt.sign(payload, /*2.*/ envs.JWT_SECRET, {
    /*3.*/ expiresIn: '1h',
  });

  res.status(200).json({
    ok: true,
    message: 'Login',
    metadata: { user: { ...user, password: '***' }, token }, //* Y acá devolvemos el token!!
  });
};

const findAll = async (req = request, res = response) => {
  const users = await repo.find();

  /*
   * Pero una buena estrategia es poder obtener el usuario que realizó la consulta, digamos
   * que queremos guardar en algún registro de logs quienes hacen muy seguido la consulta,
   * para ello, vamos a ver el req.user:
  */

  console.log(req.user)

  res.status(200).json({ ok: true, message: 'Approved', data: users });
};

export const userController = { register, login, findAll };
