import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import contact from './api/contact';
import chat from './api/chat';
import config from './vercel.json';

async function start() {
  const app = express();
  app.disable('x-powered-by');
  const production = process.env.NODE_ENV === 'production' || process.argv[1]?.endsWith('server.cjs');
  if (production) app.use((_req,res,next) => {
    for (const {key,value} of config.headers[0].headers) res.setHeader(key,value);
    next();
  });
  app.use('/api',express.json({limit:'32kb'}));
  app.all('/api/contact',contact);
  app.all('/api/chat',chat);
  app.use('/api',(_req,res) => res.status(404).json({error:'Not found'}));
  if (production) {
    const root = path.resolve('dist');
    app.use(express.static(root));
    app.get('*',(req,res) => {
      if (path.extname(req.path)) return res.sendStatus(404);
      res.sendFile(path.join(root,'index.html'));
    });
  } else {
    const {createServer} = await import('vite');
    const vite = await createServer({server:{middlewareMode:true},appType:'spa'});
    app.use(vite.middlewares);
  }
  const onError: express.ErrorRequestHandler = (err,_req,res,_next) => {
    res.status(err.status === 413 ? 413 : err.status === 400 ? 400 : 500).json({error:'Request failed'});
  };
  app.use(onError);
  app.listen(Number(process.env.PORT || 3000), process.env.HOST || '127.0.0.1');
}
void start();
