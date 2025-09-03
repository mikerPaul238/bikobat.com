interface Props {
  title?: string;
  children: JSX.Element;
  img?: string;
}

function ContentTour({ title, children, img }: Props) {
  return (
    <div className="tw-flex tw-flex-col tw-items-center tw-justify-center tw-text-bg-1">
      {title && (
        <div className="tw-mb-3 tw-text-center tw-text-6xl tw-font-bold tw-uppercase">
          {title}
        </div>
      )}
      {children}
      {img && <img src={img} alt="" className="tw-max-h-[150px] tw-w-[50%]" />}
    </div>
  );
}

export default ContentTour;
