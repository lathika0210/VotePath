FROM node:18-slim
WORKDIR /app
COPY server/package*.json ./server/
RUN cd server && npm install --production
COPY server/ ./server/
COPY client/dist/ ./client/dist/
ENV PORT=8080
EXPOSE 8080
CMD ["node", "server/index.js"]
