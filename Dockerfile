FROM node:24-slim

WORKDIR /src

COPY . .

RUN yarn

RUN yarn run build:client

RUN yarn run build:server

ENV NODE_ENV=production

EXPOSE 3001

CMD [ "node", "App/.server/dist/index.js" ]