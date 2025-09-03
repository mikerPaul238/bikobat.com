/* eslint-disable import/no-extraneous-dependencies */
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import Subheader from "@components/sub-header/Subheader";
import ErrorToaster from "@components/toaster/error";
import SuccessToaster from "@components/toaster/success";
import axios from "axios";

interface FormData {
  nickName: string;
  email: string;
  phoneNumber: string;
  message: string;
}

function Contact(): JSX.Element {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const apiUrl: string = import.meta.env.VITE_BO_API_URL;

  const onSubmit = async (data: FormData) => {
    try {
      const response = await axios.post(
        `${apiUrl}/noauth/api/v1/contact-us`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (response.status === 200) {
        toast(<SuccessToaster title={t("Success")} message={t("Submitted")} />);
        reset();
      } else {
        toast(<ErrorToaster message={t("Something went wrong")} />);
      }
    } catch (error) {
      toast(<ErrorToaster message={t("Network Error")} />);
    }
  };

  const handleInput = (event: any) => {
    // eslint-disable-next-line no-param-reassign
    event.target.value = event.target.value.replace(/\D/g, "");
  };

  return (
    <div>
      <Subheader title={t("Contact Us")} showButton={false} />
      <div className="tw-mx-[20%] tw-text-xl tw-text-[#FFFFFF] lg:tw-mx-[30%]">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="tw-mt-5">
            <div className="tw-mb-3 tw-flex">
              <label htmlFor="nick-name" className="tw-mt-1 tw-text-white">
                {t("Nick name")}
              </label>
            </div>
            <input
              id="nick-name"
              placeholder={t("Your nick name")}
              className="tw-w-[100%] tw-bg-bg-2 tw-p-4 tw-text-white"
              {...register("nickName", { required: true })}
            />
            {errors.nickName && (
              <p className="error">{t("Nick name is required.")}</p>
            )}
          </div>

          <div className="tw-mt-5">
            <div className="tw-mb-3 tw-flex">
              <label htmlFor="gmail" className="tw-mt-1 tw-text-white">
                {t("Gmail")}
              </label>
            </div>
            <input
              id="gmail"
              placeholder={t("user@gmail.com")}
              className="tw-w-[100%] tw-bg-bg-2 tw-p-4 tw-text-white"
              {...register("gmail", {
                required: t("Email is required."),
                pattern: {
                  value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: t("Invalid email format."),
                },
              })}
            />
            {errors.gmail && <p className="error">{errors.gmail.message}</p>}
          </div>

          <div className="tw-mt-5">
            <div className="tw-mb-3 tw-flex">
              <label htmlFor="phone-number" className="tw-mt-1 tw-text-white">
                {t("Phone number")}
              </label>
            </div>
            <input
              id="phone-number"
              placeholder={t("Your Phone number")}
              className="tw-w-[100%] tw-bg-bg-2 tw-p-4 tw-text-white"
              onInput={handleInput}
              {...register("phoneNumber", {
                required: t("Phone number is required."),
                pattern: {
                  value: /^[0-9+\-.]+$/,
                  message: t("Invalid phone format."),
                },
              })}
            />
            {errors.phoneNumber && (
              <p className="error">{errors.phoneNumber.message}</p>
            )}
          </div>

          <div className="tw-mt-5">
            <div className="tw-mb-3 tw-flex">
              <label htmlFor="messenger" className="tw-mt-1 tw-text-white">
                {t("Messenger")}
              </label>
            </div>
            <textarea
              id="messenger"
              placeholder={t("Enter messenger")}
              className="tw-rows-3 tw-w-[100%] tw-resize-none tw-bg-bg-2 tw-p-4 tw-text-white"
              {...register("messenger", {
                maxLength: {
                  value: 500,
                  message: t("Maximum length is 500 characters"),
                },
              })}
            />
            {errors.messenger && <p>{errors.messenger.message}</p>}
          </div>

          <button
            className="tw-mb-4 tw-mt-5 tw-flex tw-w-[100%] tw-justify-center tw-rounded-lg tw-bg-[#8AD603] tw-py-3 tw-font-bold tw-leading-6 tw-text-[#0C0D13]"
            type="submit"
          >
            {t("Send")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
