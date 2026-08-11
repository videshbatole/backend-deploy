FROM node:20.20.2-alpine3.22

WORKDIR /home/app
RUN apk add --no-cache curl

COPY package*.json .
RUN npm install 

COPY index.js .

ENV PORT=8000
EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 CMD curl -f http://localhost:${PORT}/health || exit 1

CMD [ "npm","start" ]
