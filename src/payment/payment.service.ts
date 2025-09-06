import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Order } from 'src/order/entities/order.entity';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async create(createPaymentDto: CreatePaymentDto) {
    const order = await this.orderRepository.findOne({ where: { id: createPaymentDto.orderId } });
    if (!order) throw new NotFoundException('Order not found');

    const payment = this.paymentRepository.create({
      order,
      amount: createPaymentDto.amount,
      method: createPaymentDto.method,
      status: 'completed',
    });
    return this.paymentRepository.save(payment);
  }

  async findAll() {
    return this.paymentRepository.find({ relations: ['order'] });
  }

  async findOne(id: number) {
    const payment = await this.paymentRepository.findOne({ where: { id }, relations: ['order'] });
    if (!payment) throw new NotFoundException('Payment not found');
    return payment;
  }

  async update(id: number, updatePaymentDto: UpdatePaymentDto) {
    await this.paymentRepository.update(id, updatePaymentDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const result = await this.paymentRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException('Payment not found');
    return { message: 'Payment deleted successfully' };
  }
}