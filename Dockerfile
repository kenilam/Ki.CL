FROM node:24-slim

WORKDIR /src

COPY . .

RUN yarn

RUN yarn run build:client

ENV NODE_ENV=production

EXPOSE 3001

CMD [ "yarn", "run", "build:server" ]