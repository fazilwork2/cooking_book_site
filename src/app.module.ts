import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { PostModule } from './post/post.module';
import { UserModule } from './user/user.module';
import { ProfileModule } from './profile/profile.module';
import { TagModule } from './tag/tag.module';


@Module({
  imports: [SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'ardaa4gg',
      database: 'relations',
      models: [user, Profile, Post, Tag, PostTag],
      autoLoadModels: true,
      synchronize: true, 
    }),PostModule, UserModule, ProfileModule, TagModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
