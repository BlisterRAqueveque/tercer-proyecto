import app from './app.js';
import AppDatasource from './providers/datasource.provider.js';
import pkg from 'signale';

const { Signale } = pkg;

const main = () => {
  const logger = new Signale({ scope: 'Main' });
  const port = app.get('port');

  AppDatasource.initialize()
    .then(() => logger.log('Connected to database'))
    .catch((err) => logger.error(`Unable to connect to database, ${err}`));

  app.listen(port);

  logger.log(`Server running on port ${port}`);
};

main();
