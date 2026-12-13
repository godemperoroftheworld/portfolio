# Comments Worker

Waline comment server on Cloudflare Workers with D1, served at `comments.tenzin.me`.

```bash
cp .env.example .env          # set JWT_TOKEN (32+ chars)
yarn db:migrate:local
yarn dev
```

Deploy with `yarn deploy`. 

After the first deploy, register the admin account at `/ui/`.
