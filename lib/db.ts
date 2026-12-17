import mongoose from 'mongoose';
const globalForMongoose=globalThis as unknown as {lockinMongoose?:Promise<typeof mongoose>};
export async function connectDB(){const uri=process.env.MONGODB_URI;if(!uri)throw new Error('MONGODB_URI missing');if(!globalForMongoose.lockinMongoose){globalForMongoose.lockinMongoose=mongoose.connect(uri,{dbName:process.env.MONGODB_DB||'lockin2027',serverSelectionTimeoutMS:6000}).catch(e=>{globalForMongoose.lockinMongoose=undefined;throw e;});}return globalForMongoose.lockinMongoose;}
interface StoredState { key: string; payload: unknown; updatedAt: Date; }
const stateSchema=new mongoose.Schema<StoredState>({key:{type:String,required:true,unique:true},payload:{type:mongoose.Schema.Types.Mixed,required:true},updatedAt:{type:Date,default:Date.now}},{minimize:false,strict:true});
export const StateModel: mongoose.Model<StoredState> = (mongoose.models.LockinState as mongoose.Model<StoredState> | undefined) ?? mongoose.model<StoredState>('LockinState',stateSchema);
