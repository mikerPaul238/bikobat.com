import React from "react";

function JackPosition(props: any) {
  const { data, yourTickit, typeInProgres } = props;

  let rank1;
  let rank2;
  let rank3;
  let rank4;
  let rank5;

  if (typeInProgres === "inprogresMonth") {
    rank1 = 250;
    rank2 = 750;
    rank3 = 1500;
    rank4 = 2500;
    rank5 = 5000;
  } else if (typeInProgres === "inprogresWeekly") {
    rank1 = 250;
    rank2 = 750;
    rank3 = 1500;
    rank4 = 2000;
    rank5 = 2500;
  }

  let bars = [];

  if (yourTickit > rank1) {
    bars.push(
      <div className="bar progressing bar-1">
        <div className="fill tw-bg-green" />
      </div>
    );
  }

  if (yourTickit > rank2) {
    bars.push(
      <div className="bar progressing bar-2">
        <div className="fill tw-bg-green" />
      </div>
    );
  }

  if (yourTickit > rank3) {
    bars.push(
      <div className="bar progressing bar-3">
        <div className="fill tw-bg-green" />
      </div>
    );
  }

  if (yourTickit > rank4) {
    bars.push(
      <div className="bar progressing bar-4">
        <div className="fill tw-bg-green" />
      </div>
    );
  }

  if (yourTickit > rank5) {
    bars.push(
      <div className="bar progressing bar-5">
        <div className="fill tw-bg-green" />
      </div>
    );
  }

  return <div className="bars">{bars}</div>;
}

export default JackPosition;
