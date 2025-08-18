import { request, response } from 'express';
import * as bcrypt from 'bcrypt';
import AppDatasource from '../../providers/datasource.provider.js';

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

  res.status(200).json({
    ok: true,
    message: 'Login',
    metadata: { user: { ...user, password: '***' }, token: '' },
  });
};

export const userController = { register, login };
