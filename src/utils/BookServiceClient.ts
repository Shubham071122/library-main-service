import axios from 'axios';
import { config } from '../config';
import { AppError } from './AppError';

export class BookServiceClient {
  private static baseURL = config.bookServiceUrl;

  static async getBooks() {
    try {
      const resp = await axios.get(`${this.baseURL}/books`);
      return resp.data.data;
    } catch (err: any) {
      throw new AppError('Book Service unavailable', 503);
    }
  }

  static async getBookById(id: string) {
    try {
      const resp = await axios.get(`${this.baseURL}/books/${id}`);
      return resp.data.data;
    } catch (err: any) {
      if (err.response?.status === 404) throw new AppError('Book not found in inventory', 404);
      throw new AppError('Book Service unavailable', 503);
    }
  }

  static async decreaseBook(id: string) {
    try {
      await axios.post(`${this.baseURL}/books/${id}/decrease`);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to decrease book inventory';
      throw new AppError(msg, err.response?.status || 500);
    }
  }

  static async increaseBook(id: string) {
    try {
      await axios.post(`${this.baseURL}/books/${id}/increase`);
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to increase book inventory';
      throw new AppError(msg, err.response?.status || 500);
    }
  }
}
