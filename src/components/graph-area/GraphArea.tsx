import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { Line } from "react-chartjs-2";
import { useTranslation } from "react-i18next";
import Results from "@components/results/Results";
import ResultsMobile from "@components/results/ResultsMobile";
import { AppContext, AppContextType } from "@contexts/AppContext";
import { Box } from "@mui/material";
import { BubbleDataPoint, ChartData, ChartOptions, Point } from "chart.js";
import { Chart as ChartJS } from "chart.js/auto";
import annotationPlugin from "chartjs-plugin-annotation";

import "chartjs-plugin-zoom";

import "./GraphArea.css";

const positionChart = (initMargin = 0.15) => ({
  initX: 100,
  initY: 44,
  maxLengthX: 500,
  firstLengthXY: 200,
  labelLine: 130,
  line: 126,
  lineFlagMin: (initMargin / 5) * 4,
  lineFlagMax: (initMargin / 5) * 4,
  rangeTopandBottom: initMargin * 2,
});

// const SOCKET_GAP = 250; // ms

export default function GraphArea() {
  const appContext: AppContextType | undefined = useContext(AppContext);
  const startTimeRef = useRef(appContext?.currentTime);
  const startTime: number = startTimeRef.current ? startTimeRef.current : 0;

  // check mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 600);
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const timePhase: Record<string, any> | undefined = appContext?.timeOfPhase;

  const [firstTime, setFirstTime] = useState(true);

  const [stockChartX, setStockChartX] = useState(
    Array(positionChart().initX).fill(appContext?.currentTime),
  );
  // đây mới là giá hiện nên màn hình không phải stockY
  const [stockChartY, setStockChartY] = useState<number[]>(
    Array(positionChart().initY).fill(null),
  );

  const [stockChartLive, setStockChartLive] = useState(
    Array(positionChart().initX).fill(null),
  );

  const chartMargin = useMemo(() => {
    // điểm bắt đầu get margin: (endtime - locktime + 2s) / SOCKET_GAP
    const signalLength = 48;

    const signalList = stockChartY.slice(-signalLength);
    const startValue = appContext?.phase.lockValue || signalList[0];

    const format = signalList.map((signal) =>
      Math.abs((startValue as number) - signal),
    );

    const max = Math.max(Math.max(...format) * 1.5, 0.15);

    return max;
  }, [appContext?.phase.lockValue, stockChartY]);

  const [stockY, setStockY] = useState<number[]>([]);
  const intervalRef = useRef(0);
  const [subtract, setSubtract] = useState(0);
  const [flag, setFlag] = useState(0);
  const xLineRef = useRef(0);
  const xLabelRef = useRef(0);
  const lastPosition = positionChart().initX - positionChart().initY;
  const lineColorRef = useRef("#FFFFFF");
  const { t } = useTranslation();
  const refStartFlag = useRef(0);
  const refEndFlag = useRef(0);
  const lastX = stockChartX[stockChartX.length - 1] - lastPosition;
  const lastY = stockChartY[stockChartY.length - 1];
  let lastXLineStart = stockChartX[stockChartX.length - 1];
  const inPhaseMining =
    appContext?.status.name === "MINING" && appContext?.phase.lockValue;
  const inPhaseDistribute = appContext?.status.name === "DISTRIBUTE";
  const inPhaseBet = appContext?.status.name === "BET";

  // mục đích tạo ra con này là để lấy giá cuối cùng của chart cho vào price-box và cập nhật giá bitcoin realtime của chart
  // Do trong trường hợp wss bị lỗi ko giả về tín hiệu, mình vẫn sẽ có thể thêm tín hiệu trước thêm vào stockChartY
  const lastStock = Number(stockY[stockY.length - 1]);

  const topPrice = Array(stockChartY.length + lastPosition).fill(lastY + 500); // Đây là giới hạn trên của chart
  const startFlag = new Image();
  startFlag.src = "/svg/chart/StartFlag.svg";
  const endFlag = new Image();
  endFlag.src = "/svg/chart/EndFlag.svg";

  const getTimeStamp = (date: any) => {
    const newDate = new Date(date);
    return newDate.getTime();
  };

  const currentTime: number = getTimeStamp(appContext?.phase?.currentTime) || 0;

  const lockTime: number = getTimeStamp(appContext?.phase.lockTime!) || 0;

  const legendOptions: any = false;

  ChartJS.defaults.plugins.legend = legendOptions;
  ChartJS.register(annotationPlugin);
  // ChartJS.register(zoomPlugin);

  switch (appContext?.status.name) {
    case "BET":
      lastXLineStart += appContext?.status.value || 0;
      break;
    case "MINING":
      // lastXLineStart -= timePhase?.MINING - appContext?.status.value;
      break;
    case "DISTRIBUTE": {
      lastXLineStart -=
        (timePhase?.DISTRIBUTE || 0) +
        (timePhase?.MINING || 0) -
        (appContext?.status.value || 0);
      break;
    }
    default: {
      break;
    }
  }

  const lineXMax = lastX + positionChart().line - startTime - subtract;
  const labelXValue = lastX + positionChart().labelLine - startTime - subtract;

  refStartFlag.current = lastXLineStart + 43 - startTime - subtract;
  refEndFlag.current = lastXLineStart + 83 - startTime - subtract;

  const charts = document.querySelectorAll("#area");

  // Đoạn này tới dưới là tính giá trị margin của price-box
  let height = 0;

  charts.forEach((chart) => {
    const chartHeight = chart.clientHeight;
    if (chartHeight > 0) {
      height = chartHeight;
    }
  });

  // Tính giá trị margin cho 2 price-box thể hiện giá bitcoin
  const marginTopValue =
    height *
    ((intervalRef.current +
      positionChart(chartMargin).rangeTopandBottom / 2 -
      lastY) /
      positionChart(chartMargin).rangeTopandBottom);
  const marginTopStart = appContext?.phase.lockValue
    ? height *
      ((intervalRef.current +
        positionChart(chartMargin).rangeTopandBottom / 2 -
        appContext.phase.lockValue) /
        positionChart(chartMargin).rangeTopandBottom)
    : 0;

  const handlePositionChart = () => {
    if (window.innerWidth < 375) {
      positionChart().labelLine = 126;
      positionChart().line = 116;
      ChartJS.defaults.font.size = 10;
    } else if (window.innerWidth >= 375 && window.innerWidth < 480) {
      positionChart().labelLine = 126;
      positionChart().line = 118;
    } else if (window.innerWidth >= 480 && window.innerWidth < 560) {
      positionChart().labelLine = 125;
      positionChart().line = 114;
      ChartJS.defaults.font.size = 10;
    } else if (window.innerWidth >= 560 && window.innerWidth < 640) {
      positionChart().labelLine = 126;
      positionChart().line = 117;
    } else if (window.innerWidth >= 640 && window.innerWidth < 720) {
      positionChart().labelLine = 127;
      positionChart().line = 118;
      ChartJS.defaults.font.size = 10;
    } else if (window.innerWidth >= 720 && window.innerWidth < 1024) {
      positionChart().labelLine = 128;
      positionChart().line = 120;
      ChartJS.defaults.font.size = 11;
    } else if (window.innerWidth >= 1024 && window.innerWidth < 1280) {
      positionChart().labelLine = 129;
      positionChart().line = 123;
    } else if (window.innerWidth >= 1280 && window.innerWidth < 1440) {
      positionChart().labelLine = 130;
      positionChart().line = 125;
    }
  };

  window.onresize = () => {
    handlePositionChart();
  };

  const changeNumber = (number: number | undefined) => {
    if (!number) return undefined;
    const stringNumber = number.toFixed(3).toString();
    const [integer, decimal] = stringNumber.split(".");

    const reversInteger = integer.split("").reverse().join("");

    const result = [];

    for (let i = 0; i < reversInteger.length; i += 3) {
      const joinString = reversInteger
        .slice(i, i + 3)
        .split("")
        .reverse()
        .join("");
      result.push(joinString);
    }

    result.reverse();

    const lastInteger = result.join(",");

    const finalResult = decimal ? `${lastInteger}.${decimal}` : lastInteger;

    return finalResult;
  };

  const priceMining = () => {
    if (inPhaseMining) {
      return appContext?.phase.lockValue;
    }
    return lastY;
  };

  // Đây chính là data cho đoạn giá nằm ở giữa đường xanh và đỏ
  const newArr = Array(stockChartY.length + lastPosition).fill(priceMining());

  xLineRef.current = lineXMax - flag;
  xLabelRef.current = labelXValue - flag;
  xLineRef.current += 20;
  xLabelRef.current += 20;

  const data: ChartData<
    "line",
    (number | [number, number] | Point | BubbleDataPoint | null)[],
    unknown
  > = {
    labels: stockChartX,
    datasets: [
      {
        // Đây chính là chartY, chart chính của dự án
        cubicInterpolationMode: "monotone",
        data: stockChartY,
        pointRadius: stockChartY.map((e, i, a) => (i === a.length - 1 ? 5 : 0)),
        borderColor: "#F4D56F",
        backgroundColor: "#F4D56F",
        pointStyle: "circle",
        fill: false,
      },
      // Đây là cái đường vàng vàng ở giữa, nối cái chart với price box
      {
        cubicInterpolationMode: "monotone",
        data: stockChartLive,
        borderWidth: 1,
        borderColor: "#F4D56F",
        pointStyle: false,
        backgroundColor: "blue",
        fill: false,
      },
      {
        // Giá này để cố định màu ở bên trên xuống dưới, là màu xanh
        cubicInterpolationMode: "monotone",
        data: topPrice,
        pointStyle: "line",
        fill: {
          above(context: {
            chart: {
              chartArea: { top: number; bottom: number };
              ctx: CanvasRenderingContext2D;
            };
          }): any {
            const bgColor = ["rgba(65, 135, 32, 0.5)", "rgba(65, 135, 32, 1)"];

            if (!context.chart.chartArea) {
              return "transparent";
            }
            const {
              ctx,
              chartArea: { top, bottom },
            } = context.chart;

            const gradientBd = ctx.createLinearGradient(0, top, 0, bottom / 3);
            gradientBd.addColorStop(0, bgColor[0]);
            gradientBd.addColorStop(1, bgColor[1]);
            return gradientBd;
          },
          below: "red",
          target: { value: priceMining() },
        },
      },
      {
        // Giá này để cố định màu ở giữa xuống dưới, là màu đỏ
        cubicInterpolationMode: "monotone",
        data: newArr,
        pointStyle: "line",
        borderColor: "rgba(132, 17, 31, 0.7)",

        backgroundColor: (context: {
          chart: {
            chartArea: { top: number; bottom: number };
            ctx: CanvasRenderingContext2D;
          };
        }) => {
          const bgColor = ["rgba(245, 7, 7, 0.7)", "rgba(245, 7, 7, 1)"];
          if (!context.chart.chartArea) {
            return;
          }
          const {
            ctx,
            chartArea: { top, bottom },
          } = context.chart;
          const gradientBd = ctx.createLinearGradient(0, top, 0, bottom);
          gradientBd.addColorStop(0, bgColor[0]);
          gradientBd.addColorStop(1, bgColor[1]);
          return gradientBd;
        },
        fill: true,
      },
    ],
  };
  // đoạn này là để dịch chuyển các hàng ngang giá để cho phù hợp

  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    animations: true as any,
    scales: {
      x: {
        display: false,
        min: stockChartX.length - 100,
      },
      y: {
        display: false,
        min: intervalRef.current - chartMargin,
        max: intervalRef.current + chartMargin,
      },
    },
    plugins: {
      annotation: {
        annotations: {
          line1: {
            type: "line",
            yMin: intervalRef.current - (chartMargin / 3) * 2,
            yMax: intervalRef.current - (chartMargin / 3) * 2,
            xMax: xLineRef.current + flag,
            borderColor: lineColorRef.current,
            borderWidth: 0.3,
          },
          line2: {
            type: "line",
            yMin: intervalRef.current - chartMargin / 3,
            yMax: intervalRef.current - chartMargin / 3,
            xMax: xLineRef.current + flag,
            borderColor: lineColorRef.current,
            borderWidth: 0.3,
          },
          line3: {
            type: "line",
            yMin: intervalRef.current,
            yMax: intervalRef.current,
            xMax: xLineRef.current + flag,
            borderColor: lineColorRef.current,
            borderWidth: 0.3,
          },
          line4: {
            type: "line",
            yMin: intervalRef.current + chartMargin / 3,
            yMax: intervalRef.current + chartMargin / 3,
            xMax: xLineRef.current + flag,
            borderColor: lineColorRef.current,
            borderWidth: 0.3,
          },
          line5: {
            type: "line",
            yMin: intervalRef.current + (chartMargin / 3) * 2,
            yMax: intervalRef.current + (chartMargin / 3) * 2,
            xMax: xLineRef.current + flag,
            borderColor: lineColorRef.current,
            borderWidth: 0.3,
          },

          // các đường line giá ở cuối đường
          labelLine1: {
            type: "label",
            xValue: isMobile ? xLabelRef.current + flag - 3 : xLabelRef.current + flag,
            yValue: intervalRef.current - (chartMargin / 3) * 2,
            content: changeNumber(intervalRef.current - (chartMargin / 3) * 2),
            color: "rgba(255, 255, 255, 0.4)",
          },
          labelLine2: {
            type: "label",
            xValue: isMobile ? xLabelRef.current + flag - 3 : xLabelRef.current + flag,
            yValue: intervalRef.current - chartMargin / 3,
            content: changeNumber(intervalRef.current - chartMargin / 3),
            color: "rgba(255, 255, 255, 0.4)",
          },
          labelLine3: {
            type: "label",
            xValue: isMobile ? xLabelRef.current + flag - 3 : xLabelRef.current + flag,
            yValue: intervalRef.current,
            content: changeNumber(intervalRef.current),
            color: "rgba(255, 255, 255, 0.4)",
          },
          labelLine4: {
            type: "label",
            xValue: isMobile ? xLabelRef.current + flag - 3 : xLabelRef.current + flag,
            yValue: intervalRef.current + chartMargin / 3,
            content: changeNumber(intervalRef.current + chartMargin / 3),
            color: "rgba(255, 255, 255, 0.4)",
          },
          labelLine5: {
            type: "label",
            xValue: isMobile ? xLabelRef.current + flag - 3 : xLabelRef.current + flag,
            yValue: intervalRef.current + (chartMargin / 3) * 2,
            content: changeNumber(intervalRef.current + (chartMargin / 3) * 2),
            color: "rgba(255, 255, 255, 0.4)",
          },

          lineStartFlag: {
            type: "line",
            xMin: refStartFlag.current - flag,
            xMax: refStartFlag.current - flag,
            yMin: intervalRef.current - positionChart(chartMargin).lineFlagMin,
            yMax: intervalRef.current + positionChart(chartMargin).lineFlagMax,
            borderColor: "#F4D56F",
            borderWidth: 1.2,
            borderDash: [2, 5],
            display: !inPhaseDistribute,
          },
          lineEndFlag: {
            type: "line",
            xMin: refEndFlag.current - flag,
            xMax: refEndFlag.current - flag,
            yMin: intervalRef.current - positionChart(chartMargin).lineFlagMin,
            yMax: intervalRef.current + positionChart(chartMargin).lineFlagMax,
            borderColor: "#F4D56F",
            borderWidth: 1.2,
            borderDash: [2, 5],
            display: !inPhaseDistribute,
          },
          labelStartFlag: {
            type: "label",
            content: startFlag,
            xValue: refStartFlag.current - flag,
            yValue:
              intervalRef.current +
              positionChart(chartMargin).lineFlagMax * 1.1,
            width: 20,
            height: 25,
            display: !inPhaseDistribute,
          },
          labelEndFlag: {
            type: "label",
            content: endFlag,
            xValue: refEndFlag.current - flag,
            yValue:
              intervalRef.current +
              positionChart(chartMargin).lineFlagMax * 1.1,
            width: 20,
            height: 25,
            display: !inPhaseDistribute,
          },
        },
      },
      zoom: {
        pan: {
          enabled: true,
          mode: "y",
        },
        zoom: {
          enabled: true,
          drag: true,
          mode: "y",
        },
      },
    },
  };

  // màu của price box
  const colorOfBitcoin = () => {
    let color = "#f4d56f";
    if (inPhaseMining && appContext?.phase.lockValue !== undefined) {
      if (+lastY === +appContext.phase.lockValue) color = "var(--yellow-color)";
      else if (lastY < appContext.phase.lockValue) color = "var(--red-color)";
      else color = "var(--green-color)";
    }
    return color;
  };

  useEffect(() => {
    if (appContext?.phase.currentValue) {
      // Đây là hàm sẽ cập nhật stockY khi có currentValue
      // Lưu ý stockY không phải là giá hiển thị trên màn hình mà stockChartY mới là giá hiển thị
      // Mục đích của stockY là lưu trữ giá trị và stockChartY sẽ lấy giá từ stockY tránh trường hợp currentValue bị null
      setStockY((prevChartY: any[]) => [
        ...prevChartY,
        appContext.phase.currentValue,
      ]);
    }

    // Đây là tránh trường hợp không lấy được lastStock là giá của wss thì nó sẽ tự lấy giá cuối cùng của chart
    if (lastStock) {
      setStockChartY((prevStockChartY: any) => [...prevStockChartY, lastStock]);
    } else {
      setStockChartY((prevStockChartY: any) => [
        ...prevStockChartY,
        prevStockChartY[prevStockChartY.length - 1],
      ]);
    }

    // Cập nhật stockchartX thôi ko có gì
    setStockChartX((prevStockChartX) => [
      ...prevStockChartX,
      prevStockChartX[prevStockChartX.length - 1] + 1,
    ]);

    setStockChartLive((prevStockChartLive) => {
      const newStockChartY = prevStockChartLive.slice(lastPosition);
      newStockChartY.fill(null);
      newStockChartY.push(...Array(lastPosition + 1).fill(lastStock));
      return newStockChartY;
    });

    // Make sure the distance between xLine and y is always 56
    if (
      stockChartX.length - stockChartY.length >
      positionChart().initX - positionChart().initY
    ) {
      const arrayY = Array(stockChartX.length - stockChartY.length - 56).fill(
        lastY,
      );
      setStockChartY((prev) => [...prev, ...arrayY]);
    } else if (
      stockChartX.length - stockChartY.length <
      positionChart().initX - positionChart().initY
    ) {
      const arrayX = Array(56 - stockChartX.length - stockChartY.length).fill(
        lastX,
      );
      setStockChartY((prev) => [...prev, ...arrayX]);
    }

    if (inPhaseMining) {
      setFlag(((currentTime - lockTime) / 1000) * 4);
    } else {
      setFlag(0);
    }
    if (stockChartX.length >= positionChart().maxLengthX) {
      setStockChartX((prevStockChartX) =>
        prevStockChartX.slice(
          prevStockChartX.length - positionChart().firstLengthXY,
        ),
      );
      setStockChartY((prevStockChartY: any) =>
        prevStockChartY.slice(
          prevStockChartY.length - positionChart().firstLengthXY + lastPosition,
        ),
      );
      setStockChartLive((prevStockChartLive) =>
        prevStockChartLive.slice(
          prevStockChartLive.length - positionChart().firstLengthXY,
        ),
      );
      setSubtract(
        (prev) =>
          prev + positionChart().maxLengthX - positionChart().firstLengthXY + 1,
      );
    }

    if (window.innerWidth < 480) {
      lineColorRef.current = "#B2B2B2";
    } else lineColorRef.current = "#FFFFFF";

    if ((firstTime && lastStock) || Math.abs(lastStock - lastY) > chartMargin) {
      intervalRef.current = lastStock;
      setFirstTime(false);
    } else if (
      intervalRef.current > lastStock + chartMargin * 0.5 ||
      intervalRef.current < lastStock - chartMargin * 0.5
    ) {
      setFirstTime(true);
    }
  }, [appContext?.phase.currentTime]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    handlePositionChart();
  }, []);

  useEffect(() => {
    if (stockChartY.filter((item) => !item).length > 0) {
      setStockChartY(
        Array(positionChart().initY).fill(
          (appContext!.phase.lockValue ||
            appContext!.phase.currentValue) as number,
        ),
      );
    }
  }, [appContext]);

  if (!appContext?.phase.currentValue) {
    return null;
  }

  return (
    <div className="graph_area" id="area">
      {inPhaseBet && (
        <>
          <Box className="phase__title title-2 animate-1">
            <span>
              {t("Up or down?")}
              <br />
              {t("Place your trade")}
            </span>
          </Box>
          <div className="graph_area__container animate-3" />
        </>
      )}
      {inPhaseMining && (
        <>
          <Box className="phase__title title-2 animate-2">
            <span>
              {t("No more trade")}
              <br />
              {t("Waiting for next round")}
            </span>
          </Box>
          <div className="graph_area__container animate-3" />
        </>
      )}
      {inPhaseDistribute && (
        <>
          <Box
            className="phase__title title-2 text-left"
            style={{ opacity: 0.7 }}
          >
            <span>
              {t("No more trade")}
              <br />
              {t("Waiting for next round")}
            </span>
          </Box>
          <Box
            className="graph_area__container title-2"
            sx={{ display: { xs: "none", sm: "flex" } }}
          >
            <span>
              {t("Distributing")}
              <br />
              {t("Payout...")}
            </span>
          </Box>
          <Box
            className="graph_area__container title-2"
            sx={{ display: { xs: "flex", sm: "none" } }}
          >
            <span> {t("Distributing payout...")}</span>
          </Box>
        </>
      )}
      <Box
        className="price-box-container"
        style={{
          marginTop: Number.isNaN(marginTopValue) ? 0 : marginTopValue,
        }}
      >
        <div className="price-box">
          <div className="price-box__title title-2">{t("Live bitcoin")}</div>
          <div
            className="price-box__value title-2"
            style={{ color: colorOfBitcoin() }}
          >
            {changeNumber(lastY)}
          </div>
        </div>
      </Box>
      {inPhaseMining && (
        <Box
          className="price-box-start"
          style={{
            marginTop: Number.isNaN(marginTopStart) ? 0 : marginTopStart,
          }}
        >
          <div className="price-box">
            <div className="price-box__title title-2">{t("Start rate")}</div>
            <div className="price-box__value title-2">
              {changeNumber(appContext?.phase?.lockValue)}
            </div>
          </div>
        </Box>
      )}
      <div className="chartBox">
        <Line data={data} options={options} plugins={[annotationPlugin]} />
      </div>
      <div className="bg-top" />
      <div className="bg-bottom" />
      <Results />
      <ResultsMobile />
    </div>
  );
}
