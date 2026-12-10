export class AppErrorTitle extends Error {
    statusCode;
    code;
    constructor(statusCode, message, code) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.name = 'AppErrorTitle';
    }
}
//# sourceMappingURL=AppErrorTitle.js.map