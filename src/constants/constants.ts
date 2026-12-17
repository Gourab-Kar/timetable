
export const DAYS = [
  {
    id: "MON",
    value: "Mon"
  },
  {
    id: "TUE",
    value: "Tue"
  },
  {
    id: "WED",
    value: "Wed"
  },
  {
    id: "THU",
    value: "Thu"
  },
  {
    id: "FRI",
    value: "Fri"
  },
  {
    id: "SAT",
    value: "Sat"
  },
  {
    id: "SUN",
    value: "Sun"
  }
];

export const STATUS = [
  {
    id: 'ns',
    value: 'ns',
    label: 'NOT STARTED'
  },
  {
    id: 'completed',
    value: 'completed',
    label: 'COMPLETED'
  },
  {
    id: 'wip',
    value: 'wip',
    label: 'WIP'
  },
  {
    id: 'delayed',
    value: 'delayed',
    label: 'DELAYED'
  },
  {
    id: 'deferred',
    value: 'deferred',
    label: 'DEFERRED'
  }
];

export const getHoursList = () => {
  let hours = [];

  for (let i=0; i<24; i++) {
    let hhStr = '';

    if (i<10) hhStr += '0';

    hhStr += i;

    hours.push({
      label: hhStr,
      value: hhStr
    });
  }

  return hours;
}

export const getMinsList = () => {
  let mins = [];

  for (let i=0; i<=45; i=i+15) {
    let minsStr = '';

    if (i === 0) {
      mins.push({
        label: '00',
        value: '00'
      });
    } else {
      minsStr += i;

      mins.push({
        label: minsStr,
        value: minsStr
      });

    }
  }

  return mins;
}