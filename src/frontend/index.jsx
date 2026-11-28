import React, { useState } from 'react';
import ForgeReconciler, { Text, Stack, Heading, Button, Table, Row, Cell } from '@forge/react';

const teams = [
  { name: 'Team Alpha', idea: 'AI Study Buddy', score: 85 },
  { name: 'Team Beta', idea: 'Eco Tracker', score: 92 },
  { name: 'Team Gamma', idea: 'Health App', score: 78 },
];

const App = () => {
  const [voted, setVoted] = useState(false);
  return (
    <Stack space="space.200">
      <Heading as="h1">🏆 Hackathon Hub</Heading>
      <Text>Manage teams, submissions and judging in one place.</Text>
      <Heading as="h2">Leaderboard</Heading>
      <Table>
        <Row>
          <Cell><Text>Team</Text></Cell>
          <Cell><Text>Idea</Text></Cell>
          <Cell><Text>Score</Text></Cell>
        </Row>
        {teams.map(t => (
          <Row>
            <Cell><Text>{t.name}</Text></Cell>
            <Cell><Text>{t.idea}</Text></Cell>
            <Cell><Text>{t.score} / 100</Text></Cell>
          </Row>
        ))}
      </Table>
      <Button appearance="primary" onClick={() => setVoted(true)}>
        {voted ? '✅ Voted!' : 'Vote for Best Team'}
      </Button>
    </Stack>
  );
};

ForgeReconciler.render(<React.StrictMode><App /></React.StrictMode>);
