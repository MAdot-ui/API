import { css } from '@emotion/css';
import { theme } from '#core/theme';

export const searchContainer = css`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  align-items: center;

  input,
  select {
    padding: 0.6rem 1rem;
    border: 1px solid ${theme.palette.divider};
    border-radius: 4px;
    font-size: 1rem;
    outline: none;
    transition: border-color 0.2s;

    &:focus {
      border-color: ${theme.palette.primary.main};
    }
  }

  button {
    padding: 0.6rem 1.5rem;
    border: none;
    border-radius: 4px;
    background-color: ${theme.palette.primary.main};
    color: white;
    cursor: pointer;
    font-weight: 600;
    transition: background-color 0.2s;

    &:hover {
      background-color: ${theme.palette.primary.dark};
    }
  }
`;

export const root = css`
  & > :nth-child(n + 2) {
    margin-top: 2rem;
  }
`;

export const list = css`
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  grid-row-gap: 2rem;
  grid-column-gap: 2rem;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (min-width: ${theme.breakpoints.values.sm}px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (min-width: ${theme.breakpoints.values.md}px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;

export const pagination = css`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1.5rem;
  margin-top: 3rem;
  padding: 1rem;

  span {
    font-weight: 500;
    color: ${theme.palette.text.secondary};
  }

  button {
    padding: 0.5rem 1.5rem;
    border: none;
    border-radius: 4px;
    background-color: ${theme.palette.primary.main};
    color: white;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    font-weight: 600;

    &:hover:not(:disabled) {
      background-color: ${theme.palette.primary.dark};
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    &:disabled {
      background-color: ${theme.palette.action.disabledBackground};
      color: ${theme.palette.action.disabled};
      cursor: not-allowed;
    }
  }
`;
