FROM node:22

WORKDIR /app

COPY package.json .

RUN npm install

COPY app.js inventory.json .

EXPOSE 4000

CMD ["npm", "start"]  
