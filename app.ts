import express from 'express';
import type { Request } from 'express';

import cors from 'cors';
import morgan from 'morgan';
import helmet from 'helmet';
import { UserRepository } from './src/modules/users/users.repository';
import { Role } from './prisma/generated/prisma/enums';
import { UserService } from './src/modules/users/users.services';
import { v1Router } from './src/router/v1.router';

const app = express();

app.use(helmet());
app.use((req, res, next) => {
  const start = Date.now();
  next();
  const end = Date.now() - start;
  console.log(`Time difference ${end}ms`);
});
app.use(cors());
app.use(express.json());

morgan.token('body', (req) => {
  const request = req as Request;
  return JSON.stringify(request.body);
});

app.use(
  morgan(
    ':remote-addr - :remote-user [:date[iso]] ":method :url HTTP/:http-version" :status :res[content-length] :body ":referrer" ":user-agent"'
  )
);

app.use('/api/v1',v1Router)

const testRepositoryConnection = async () => {
  try {
    console.log('⏳ Testing UserRepository.createUser()...');
    const userService = new UserService();

    const testUser = await userService.list()
    // const testUser = await userService.create({
    //   name: "Test Driver",
    //   email: `driver.${Date.now()}@logistic.com`, // Dynamic email to avoid unique constraint crashes
    //   password: "securepaword123",
    //   passwordConfirmation: "securerd123",
    //   role: Role.STAFF
    // });

    console.log('✅ Repository Test Success! Created User:', testUser);
  } catch (error) {
    console.error('❌ Repository Test Failed:', error);
  }
};

// testRepositoryConnection();

export { app };
