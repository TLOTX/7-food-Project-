import {Types, type ClientSession, type Model, type QueryFilter, type UpdateQuery} from 'mongoose';
import type {PaginationResult, PaginationOptions} from '../../types';

export abstract class BaseRepository<T> {
    protected constructor(protected readonly model: Model<T>) {}
    protected isValidId(id: string): boolean {
        return Types.ObjectId.isValid(id);
    }
    
    async findById(id: string, session?: ClientSession): Promise<T | null> {
        if (!this.isValidId(id)) return null;
        return this.model.findById(id).session(session ?? null).lean().exec();
    }

    async findOne(filter: QueryFilter<T>, session?: ClientSession): Promise<T | null> {
        return this.model.findOne(filter).session(session ?? null).lean().exec();
    }

    async exists(filter: QueryFilter<T>, session?: ClientSession): Promise<boolean> {
        return this.model.exists(filter).session(session ?? null).lean().exec() !== null;
    }

    async create(data: Partial<T>, session?: ClientSession): Promise<T> {
        const doc = new this.model(data);
        await doc.save({session: session ?? null});
        return doc.toObject() as T;
    }
    
    async updateById(id: string, update: UpdateQuery<T>, session?: ClientSession): Promise<T | null> {
        if (!this.isValidId(id)) return null;
            return this.model.findByIdAndUpdate(id, update, {new: true, runValidators: true, session: session ?? null}).lean().exec();
    }

    async deleteByID(id: string): Promise<T | null> {
        if (!this.isValidId(id)) return null;
        const result = await this.model.findByIdAndDelete({id: id}).lean().exec();
        return result;
    }

    async paginate(filter: QueryFilter<T>,{ page, limit, sort }: PaginationOptions, projection?: string,): Promise<PaginationResult<T>> {
    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      this.model
        .find(filter, projection)
        .sort(sort ?? { createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.model.countDocuments(filter).exec(),
    ]);
    return { items, page, limit, total, totalPage: Math.max(1, Math.ceil(total / limit)) };
  }

}

