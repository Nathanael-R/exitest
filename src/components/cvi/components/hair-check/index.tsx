import React, { memo, useEffect } from "react";
import { DailyVideo, useDaily } from "@daily-co/daily-react";
import { CameraSelectBtn, MicSelectBtn } from "../device-select";
import { useStartHaircheck } from "../../hooks/use-start-haircheck";
import { useLocalCamera } from "../../hooks/use-local-camera";
import { Loader2 } from "lucide-react";

const JoinBtn = ({
  onClick,
  disabled,
  className,
  loading,
}: {
  loading?: boolean;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) => {
  return (
    <button
      className={`p-1 border border-white/10 bg-white/10 rounded-full text-white h-[3.625rem] flex items-center justify-center font-medium disabled:opacity-50 ${className || ""}`}
      type="button"
      onClick={onClick}
      disabled={disabled || loading}
    >
      <div className="flex items-center justify-center bg-[#32c75c] rounded-full px-4 shadow-md h-12 min-w-[8.5rem] transition-colors duration-200 hover:bg-[rgba(62,192,97,0.9)] text-black">
        {loading ? "Joining..." : "Join Now"}
      </div>
    </button>
  );
};

export const HairCheck = memo(
  ({
    isJoinBtnLoading = false,
    onJoin,
    onCancel,
    hideSidebar = false,
    title,
  }: {
    isJoinBtnLoading?: boolean;
    onJoin: () => void;
    onCancel?: () => void;
    hideSidebar?: boolean;
    title?: string;
  }) => {
    const daily = useDaily();

  const { localSessionId, isCamMuted } = useLocalCamera();

    const {
      isPermissionsPrompt,
      isPermissionsLoading,
      isPermissionsGranted,
      isPermissionsDenied,
      requestPermissions,
    } = useStartHaircheck();

    useEffect(() => {
      requestPermissions();
    }, [requestPermissions]);

    const onCancelHairCheck = () => {
      if (daily) {
        daily.leave();
      }
      onCancel?.();
    };

    const getDescription = () => {
      if (isPermissionsPrompt) {
        return "Make sure your camera and mic are ready!";
      }
      if (isPermissionsLoading) {
        return "Getting your camera and mic ready...";
      }
      if (isPermissionsDenied) {
        return "Camera and mic access denied. Allow permissions to continue.";
      }
      return "You're all set! Your device is ready.";
    };
    return (
      <div className="relative w-full text-center flex flex-col items-center justify-center aspect-[9/16] overflow-hidden rounded-md max-h-[90vh] md:aspect-[16/9]">
        {/* Top overlay title */}
        {title && (
          <div className="absolute top-4 left-4 text-white font-semibold z-10">
            {title}
          </div>
        )}

        {isPermissionsGranted && !isCamMuted ? (
          <DailyVideo
            type="video"
            sessionId={localSessionId}
            mirror
            className="w-full h-full object-cover !important absolute inset-0 transition-opacity duration-300"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-900 z-5 pointer-events-none flex items-center justify-center">
              <span className="w-[12.5rem] h-[12.5rem] rounded-full bg-white/10 flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="88"
                  height="89"
                  viewBox="0 0 88 89"
                  fill="none"
                  aria-label="Haircheck User"
                  role="img"
                >
                  <path
                    d="M44 48.6406C17.952 48.6406 8.80005 61.8406 8.80005 70.6406V83.8406H79.2001V70.6406C79.2001 61.8406 70.0481 48.6406 44 48.6406Z"
                    fill="url(#paint0_linear_7135_21737)"
                  />
                  <path
                    d="M44 44.2406C54.9352 44.2406 63.7999 35.3759 63.7999 24.4406C63.7999 13.5054 54.9352 4.64062 44 4.64062C33.0647 4.64062 24.2 13.5054 24.2 24.4406C24.2 35.3759 33.0647 44.2406 44 44.2406Z"
                    fill="url(#paint1_linear_7135_21737)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_7135_21737"
                      x1="36.5001"
                      y1="43"
                      x2="44.0001"
                      y2="97.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="paint1_linear_7135_21737"
                      x1="44"
                      y1="4.64062"
                      x2="44"
                      y2="44.2406"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </div>
            {/* Centered message when permissions not granted */}
            {!isPermissionsGranted && (
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white z-10">
                <div className="font-bold text-xl">Camera and Mic access is required</div>
                <div className="opacity-80 mt-1">Allow access to continue</div>
              </div>
            )}
          </>
        )}

        {!hideSidebar && (
          <div className="absolute right-0 bottom-0 left-0 w-full bg-slate-950/45 backdrop-blur-2xl border-l border-white/20 z-5 md:left-auto md:top-0 md:bottom-0 md:w-[17.5rem] lg:w-[23rem]">
            <div className="relative flex flex-col items-center justify-between p-6 gap-6 w-full h-full md:p-4 lg:p-8">
              {!isPermissionsGranted && (
                <div className="text-yellow-500 flex items-center justify-between gap-2 w-full">
                  <Loader2 className="animate-spin" />
                  <span>Waiting for permissions...</span>
                  <button
                    onClick={requestPermissions}
                    className="text-white bg-green-500 px-2 py-1 rounded"
                  >
                    Refresh
                  </button>
                </div>
              )}

              {isPermissionsDenied ? (
                <button
                  type="button"
                  onClick={onCancelHairCheck}
                  className="md:hidden absolute -top-[5.125rem] left-1/2 -translate-x-1/2 z-20 px-4 py-4 rounded-full border border-white/10 bg-red-500/80 text-white font-medium hover:bg-red-500"
                >
                  Cancel
                </button>
              ) : (
                <JoinBtn
                  loading={isJoinBtnLoading}
                  disabled={!isPermissionsGranted}
                  className="md:hidden absolute -top-[5.125rem] left-1/2 -translate-x-1/2 z-20"
                  onClick={onJoin}
                />
              )}
              <div />
              <div className="flex flex-col items-center justify-center gap-8">
                <div className="text-white text-lg md:text-xl font-medium">
                  {getDescription()}
                </div>
                {isPermissionsDenied ? (
                  <button
                    type="button"
                    onClick={onCancelHairCheck}
                    className="hidden md:flex px-4 py-4 rounded-full border border-white/10 bg-red-500/80 text-white font-medium hover:bg-red-500"
                  >
                    Cancel
                  </button>
                ) : (
                  <JoinBtn
                    loading={isJoinBtnLoading}
                    disabled={!isPermissionsGranted}
                    className="hidden md:flex"
                    onClick={onJoin}
                  />
                )}
              </div>
              <div className="flex items-end justify-between gap-4 w-full">
                <MicSelectBtn />
                <CameraSelectBtn />
              </div>
            </div>
          </div>
        )}

        {hideSidebar && (
          <div className="absolute left-1/2 bottom-4 -translate-x-1/2 z-20 w-full pointer-events-none">
            <div className="mx-auto bg-slate-950/50 backdrop-blur-md border border-white/15 rounded-full px-3 py-2 w-fit flex gap-3 items-center justify-center pointer-events-auto">
              <MicSelectBtn />
              <CameraSelectBtn />
            </div>
          </div>
        )}
      </div>
    );
  }
);

HairCheck.displayName = "HairCheck";
