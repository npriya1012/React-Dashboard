import React from 'react';
import { LineChart, Line, XAxis, YAxis } from 'recharts';

const ChartCard = React.memo(({ data }) => {
  return (
    <LineChart width={400} height={250} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Line type="monotone" dataKey="value" />
    </LineChart>
  );
});

export default ChartCard;