import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { GuessResult, ValidationError } from './types';

export class WordleAPI {
  private client: AxiosInstance;
  private baseURL: string;

  constructor(baseURL: string = 'https://wordle.votee.dev:8000') {
    this.baseURL = baseURL;
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Guess against the daily puzzle
   */
  async guessDaily(guess: string, size: number = 5): Promise<GuessResult[]> {
    try {
      const response: AxiosResponse<GuessResult[]> = await this.client.get(
        '/daily',
        {
          params: {
            guess,
            size,
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        const validationError = error.response.data as ValidationError;
        throw new Error(
          `Validation error: ${JSON.stringify(validationError.detail)}`
        );
      }
      throw error;
    }
  }

  /**
   * Guess against a random word
   */
  async guessRandom(
    guess: string,
    size: number = 5,
    seed?: number
  ): Promise<GuessResult[]> {
    try {
      const params: any = { guess, size };
      if (seed !== undefined) {
        params.seed = seed;
      }

      const response: AxiosResponse<GuessResult[]> = await this.client.get(
        '/random',
        {
          params,
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        const validationError = error.response.data as ValidationError;
        throw new Error(
          `Validation error: ${JSON.stringify(validationError.detail)}`
        );
      }
      throw error;
    }
  }

  /**
   * Guess against a selected word
   */
  async guessWord(word: string, guess: string): Promise<GuessResult[]> {
    try {
      const response: AxiosResponse<GuessResult[]> = await this.client.get(
        `/word/${encodeURIComponent(word)}`,
        {
          params: {
            guess,
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 422) {
        const validationError = error.response.data as ValidationError;
        throw new Error(
          `Validation error: ${JSON.stringify(validationError.detail)}`
        );
      }
      throw error;
    }
  }

  /**
   * Set a custom base URL for the API
   */
  setBaseURL(baseURL: string): void {
    this.baseURL = baseURL;
    this.client.defaults.baseURL = baseURL;
  }
}
