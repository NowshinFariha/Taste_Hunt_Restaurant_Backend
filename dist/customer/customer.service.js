"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerProfileService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const custom_exceptions_1 = require("./exceptions/custom.exceptions");
const customer_entity_1 = require("./entities/customer.entity");
const user_entity_1 = require("../auth/entities/user.entity");
let CustomerProfileService = class CustomerProfileService {
    customerRepository;
    userRepository;
    constructor(customerRepository, userRepository) {
        this.customerRepository = customerRepository;
        this.userRepository = userRepository;
    }
    async getCustomerProfile(userId) {
        console.log('Fetching customer profile for user ID:', userId);
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('Customer not found');
        }
        return user;
    }
    async updateCustomerProfile(customerId, updateCustomerDto) {
        const customer = await this.userRepository.findOne({ where: { id: customerId } });
        console.log('Customer ID:', customerId);
        console.log('Update DTO:', updateCustomerDto);
        if (!customer) {
            console.log('Customer not found for ID:', customerId);
            throw new custom_exceptions_1.CustomerNotFoundException();
        }
        Object.assign(customer, updateCustomerDto);
        try {
            await this.customerRepository.save(customer);
            return { message: 'Customer profile updated successfully', customer };
        }
        catch (error) {
            throw new Error('Failed to update customer profile');
        }
    }
};
exports.CustomerProfileService = CustomerProfileService;
exports.CustomerProfileService = CustomerProfileService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(customer_entity_1.Customer)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], CustomerProfileService);
//# sourceMappingURL=customer.service.js.map