import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Order } from 'src/order/entities/order.entity';
export declare class PaymentService {
    private paymentRepository;
    private orderRepository;
    constructor(paymentRepository: Repository<Payment>, orderRepository: Repository<Order>);
    create(createPaymentDto: CreatePaymentDto): Promise<Payment>;
    findAll(): Promise<Payment[]>;
    findOne(id: number): Promise<Payment>;
    update(id: number, updatePaymentDto: UpdatePaymentDto): Promise<Payment>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
