import { IsNotEmpty, IsOptional, IsString, Length, MinLength} from "class-validator";

export class Shipping_address_DTO {
    @IsString()
    @MinLength(3)
    indirizzo!: string;

    @Length(5)
    cap!: string;

    @IsString()
    citta!: string;

    @IsString()
    provincia!: string;

    @IsOptional()
    note!: string;
}