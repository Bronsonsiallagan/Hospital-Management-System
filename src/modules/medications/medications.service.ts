import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Medication } from './medication.entity';
import { CreateMedicationDto, UpdateMedicationDto, UpdateStockDto } from './dto/medication.dto';

@Injectable()
export class MedicationsService {
  constructor(
    @InjectRepository(Medication)
    private medicationsRepository: Repository<Medication>,
  ) {}

  async create(createMedicationDto: CreateMedicationDto): Promise<Medication> {
    const medication = this.medicationsRepository.create(createMedicationDto);
    return await this.medicationsRepository.save(medication);
  }

  async findAll(): Promise<Medication[]> {
    return await this.medicationsRepository.find();
  }

  async findOne(id: string): Promise<Medication> {
    const medication = await this.medicationsRepository.findOne({ where: { id } });
    if (!medication) {
      throw new NotFoundException(`Medication with ID ${id} not found`);
    }
    return medication;
  }

  async update(id: string, updateMedicationDto: UpdateMedicationDto): Promise<Medication> {
    await this.findOne(id);
    await this.medicationsRepository.update(id, updateMedicationDto);
    return this.findOne(id);
  }

  async updateStock(id: string, updateStockDto: UpdateStockDto): Promise<Medication> {
    const medication = await this.findOne(id);
    const newStock = medication.stock + updateStockDto.quantity;
    
    if (newStock < 0) {
      throw new BadRequestException('Stock cannot be negative');
    }
    
    await this.medicationsRepository.update(id, { stock: newStock });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.medicationsRepository.delete(id);
  }
}
