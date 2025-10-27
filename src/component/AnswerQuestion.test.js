import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import AnswerQuestion from './AnswerQuestion';

describe('AnswerQuestion', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders the component correctly', () => {
    const { getByText, getByLabelText } = render(<AnswerQuestion />);
    expect(getByText('Answer Question')).toBeInTheDocument();
    expect(getByLabelText('Ask a question:')).toBeInTheDocument();
    expect(getByText('Get Answer')).toBeInTheDocument();
  });

  it('shows an answer when a valid question is asked', async () => {
    const { getByText, getByLabelText } = render(<AnswerQuestion />);
    const input = getByLabelText('Ask a question:');
    const button = getByText('Get Answer');

    fireEvent.change(input, { target: { value: 'What is the capital of France?' } });
    fireEvent.click(button);

    expect(getByText('Loading...')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(getByText('Answer: Paris')).toBeInTheDocument();
  });

  it('shows an error when an unknown question is asked', async () => {
    const { getByText, getByLabelText } = render(<AnswerQuestion />);
    const input = getByLabelText('Ask a question:');
    const button = getByText('Get Answer');

    fireEvent.change(input, { target: { value: 'Unknown question' } });
    fireEvent.click(button);

    expect(getByText('Loading...')).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(getByText('Sorry, I do not have an answer for that question.')).toBeInTheDocument();
  });
});
