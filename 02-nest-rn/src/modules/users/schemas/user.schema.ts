import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { IsEmpty } from 'class-validator';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ timestamps: true })
export class User {
  @IsEmpty()
  name: string;

  email: string;

  password: string;

  phone: string;

  address: string;

  image: string;

  @Prop({ default: 'USERS' })
  role: string;

  @Prop({ default: 'LOCAL' })
  accountType: string;

  @Prop({ default: false })
  isActive: boolean;

  @Prop()
  codeId: string;

  @Prop()
  codeExpired: Date;
}
export const UserSchema = SchemaFactory.createForClass(User);
