import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { CustomerNotFoundException } from './exceptions/custom.exceptions';
import { Customer } from './entities/customer.entity';
import { User } from 'src/auth/entities/user.entity'; 
@Injectable()
export class CustomerProfileService {
  constructor(
    @InjectRepository(Customer)
    private customerRepository: Repository<Customer>,
    @InjectRepository(User)
    private userRepository: Repository<User>, 
  ) {}

 
  async getCustomerProfile(userId: number) {
    console.log('Fetching customer profile for user ID:', userId);
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Customer not found');
    }
    return user;
  }

 
  async updateCustomerProfile(customerId: number, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.userRepository.findOne({ where: { id: customerId } });
    console.log('Customer ID:', customerId);
    console.log('Update DTO:', updateCustomerDto);

    if (!customer) {
      console.log('Customer not found for ID:', customerId);
      throw new CustomerNotFoundException();
    }


  Object.assign(customer, updateCustomerDto);
  try {
    await this.customerRepository.save(customer);
    return { message: 'Customer profile updated successfully', customer };
  } catch (error) {
    // Handle DB errors if needed
    throw new Error('Failed to update customer profile');
  }
  }
}