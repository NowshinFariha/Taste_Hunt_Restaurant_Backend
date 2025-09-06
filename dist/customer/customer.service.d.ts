import { Repository } from 'typeorm';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Customer } from './entities/customer.entity';
import { User } from 'src/auth/entities/user.entity';
export declare class CustomerProfileService {
    private customerRepository;
    private userRepository;
    constructor(customerRepository: Repository<Customer>, userRepository: Repository<User>);
    getCustomerProfile(userId: number): Promise<User>;
    updateCustomerProfile(customerId: number, updateCustomerDto: UpdateCustomerDto): Promise<{
        message: string;
        customer: User;
    }>;
}
