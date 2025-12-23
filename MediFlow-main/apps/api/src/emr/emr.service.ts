import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EmrDraft } from './emr.schema';

@Injectable()
export class EmrService {
  constructor(@InjectModel(EmrDraft.name) private readonly emrModel: Model<EmrDraft>) {}

  async create(payload: { patient_info?: any; transcript: string; draft: any; source?: string }) {
    const doc = await this.emrModel.create({
      patient_info: payload.patient_info ?? null,
      transcript: payload.transcript,
      draft: payload.draft,
      source: payload.source ?? 'smartvoice-stt',
    });
    return doc;
  }

  async findById(id: string) {
    const doc = await this.emrModel.findById(id).lean();
    if (!doc) throw new NotFoundException('EMR draft not found');
    return doc;
  }
}
