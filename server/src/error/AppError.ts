
export class AppError extends Error{
    public readonly code: string;
    public readonly httpStatus: number;

    constructor(code: string, httpStatus = 500, message: string) {
        super(message)
        this.code = code
        this.httpStatus= httpStatus
        
    }
}