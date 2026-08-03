import { ApiProperty } from "@nestjs/swagger";
import { Product } from "../../products/entities";
import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate, OneToMany } from "typeorm";



@Entity('users')
export class User  {

    @ApiProperty()
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ApiProperty()
    @Column('text', {
        unique: true,
    })
    email: string;

    @ApiProperty()
    @Column('text', {
        select: false,
    })
    password: string;

    @ApiProperty()
    @Column('text')
    fullName: string;

    @ApiProperty()
    @Column('bool', {
        default: true,
    })
    isActive: boolean;

    @ApiProperty()
    @Column('text', {
    array: true,
    default: ['user'],
  })
    roles: string[];


  @OneToMany(
    () => Product,
    (product) => product.user,
  )
  product: Product;


    @Column('timestamp', {
        default: () => 'CURRENT_TIMESTAMP',
    })
    createdAt: Date;

    @Column('timestamp', {
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    })
    updatedAt: Date;

    @BeforeInsert()
    checkFieldsBeforeInsert() {
        this.email = this.email.toLowerCase().trim();
    }

    @BeforeUpdate()
    checkFieldsBeforeUpdate() {
        this.checkFieldsBeforeInsert();
    }
}
