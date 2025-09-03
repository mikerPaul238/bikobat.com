import SkipButton from "@components/tour/SkipButton";
import Step2 from "@components/tour/Step2";
import Step3 from "@components/tour/Step3";
import Step3Mobile from "@components/tour/Step3Mobile";
import Step4 from "@components/tour/Step4";
import Step4Mobile from "@components/tour/Step4Mobile";
import Step5 from "@components/tour/Step5";
import Step6 from "@components/tour/Step6";
import Step7 from "@components/tour/Step7";
import Step8 from "@components/tour/Step8";
import Step9 from "@components/tour/Step9";
import Step10 from "@components/tour/Step10";
import Step11 from "@components/tour/Step11";
import Step12 from "@components/tour/Step12";
import Step13 from "@components/tour/Step13";
import Step14 from "@components/tour/Step14";

export const TOUR_STEPS = [
  {
    content: (
      <div className="tw-w-[80vw] sm:tw-w-[50vw]">
        <img src="../svg/pools_img.png" width="100%" alt="" />
      </div>
    ),
    locale: {
      skip: (
        <SkipButton className="tw-rounded-[10px] tw-bg-white tw-px-[40px] tw-py-[8px] tw-text-[16px] tw-font-bold tw-uppercase  tw-text-black sm:tw-px-[120px]" />
      ),
    },
    placement: "center",
    target: "body",
    styles: {
      tooltip: {
        width: "100%",
      },
    },
  },
  {
    target: "#step-2",
    content: <Step2 />,
    placement: "top",
    styles: {
      tooltip: {
        marginLeft: "15px",
      },
    },
  },
  {
    target: ".pool-side.pool-side--up.desktop .btn--up",
    content: <Step3 />,
    placement: "top",
  },
  {
    target: ".pool-side.pool-side--down.desktop .btn--down",
    content: <Step4 />,
    placement: "top",
  },
  {
    target: ".pools-wrap .pool-side--up .pool-trade__btn",
    content: <Step3Mobile />,
    placement: "top",
  },
  {
    target: ".pool-trade__btn .btn-fill-mobile.btn-fill--down",
    content: <Step4Mobile />,
    placement: "top",
    styles: {
      tooltip: {
        marginLeft: "15px",
      },
    },
  },
  {
    target: ".header",
    content: <Step5 />,
    placement: "bottom",
    styles: {
      tooltip: {
        marginLeft: "13px",
      },
    },
  },
  {
    target: ".header",
    content: <Step6 />,
    placement: "bottom",
    styles: {
      tooltip: {
        marginLeft: "13px",
      },
    },
  },
  {
    placement: "center",
    target: "body",
    showSkipButton: false,
    styles: {
      buttonNext: {
        backgroundColor: "#18191F",
        width: "100%",
        borderRadius: "10px",
        outline: "none",
        textTransform: "uppercase",
        fontWeight: "bold",
      },
    },
    content: <Step7 />,
  },
  {
    target: ".stats--up",
    placement: "bottom",
    content: <Step8 />,
  },
  {
    target: ".stats--down",
    placement: "bottom",
    content: <Step9 />,
    styles: {
      tooltip: {
        marginLeft: "12px",
      },
    },
  },
  {
    target: ".step-timer",
    placement: "bottom",
    content: <Step10 />,
    styles: {
      tooltip: {
        marginLeft: "12px",
      },
    },
  },
  {
    placement: "center",
    target: "body",
    content: <Step11 />,
  },
  {
    placement: "center",
    target: "body",
    content: <Step12 />,
  },
  {
    placement: "center",
    target: "body",
    content: <Step13 />,
    locale: {
      skip: (
        <SkipButton className="tw-rounded-[10px] tw-bg-white tw-px-[45px] tw-py-2 tw-font-bold tw-uppercase  tw-text-black sm:tw-px-[50px]" />
      ),
    },
  },
  {
    placement: "center",
    target: "body",
    content: <Step14 />,
  },
];
