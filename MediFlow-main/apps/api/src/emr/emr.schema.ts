import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class EmrDraft extends Document {
  @Prop({ type: Object })
  patient_info: any;

  @Prop({ required: true })
  transcript: string;

  @Prop({ type: Object, required: true })
  draft: any;

  @Prop({ default: 'smartvoice-stt' })
  source: string;
}

export const EmrDraftSchema = SchemaFactory.createForClass(EmrDraft);
