import { describe, expect, it } from 'vitest';
import {computerChoice, rpsRound} from '../scripts/rps';

describe('computerChoice()', () => {

  it('returns randomly one of "rock","paper","scissors"', () => {
    const results = ['rock', 'paper', 'scissors']

    expect(results).toContain(computerChoice());
  })

})

describe('rpsRound(humanChoice)', () => {

  it('returns an array of the two player\'s choices and the winner', () => {
    const results = ['rock','paper','scissors'];
    const players = ['human','computer','draw'];
    let roundResult = rpsRound('rock');

    expect(results).toContain(roundResult.human);
    expect(results).toContain(roundResult.comp);
    expect(players).toContain(roundResult.winner);

    roundResult = rpsRound('paper');

    expect(results).toContain(roundResult.human);
    expect(results).toContain(roundResult.comp);
    expect(players).toContain(roundResult.winner);

    roundResult= rpsRound('scissors');

    expect(results).toContain(roundResult.human);
    expect(results).toContain(roundResult.comp);
    expect(players).toContain(roundResult.winner);
  })
})