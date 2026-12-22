// Ошибка, которая знает, с каким HTTP-статусом на неё отвечать
export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
