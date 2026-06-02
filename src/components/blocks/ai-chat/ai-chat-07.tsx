"use client";

import * as React from "react";

function IconCopy(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M6.9998 6V3C6.9998 2.44772 7.44752 2 7.9998 2H19.9998C20.5521 2 20.9998 2.44772 20.9998 3V17C20.9998 17.5523 20.5521 18 19.9998 18H16.9998V20.9991C16.9998 21.5519 16.5499 22 15.993 22H4.00666C3.45059 22 3 21.5554 3 20.9991L3.0026 7.00087C3.0027 6.44811 3.45264 6 4.00942 6H6.9998ZM5.00242 8L5.00019 20H14.9998V8H5.00242ZM8.9998 6H16.9998V16H18.9998V4H8.9998V6Z" />
    </svg>
  );
}

function IconThumbUp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M14.5998 8.00033H21C22.1046 8.00033 23 8.89576 23 10.0003V12.1047C23 12.3659 22.9488 12.6246 22.8494 12.8662L19.755 20.3811C19.6007 20.7558 19.2355 21.0003 18.8303 21.0003H2C1.44772 21.0003 1 20.5526 1 20.0003V10.0003C1 9.44804 1.44772 9.00033 2 9.00033H5.48184C5.80677 9.00033 6.11143 8.84246 6.29881 8.57701L11.7522 0.851355C11.8947 0.649486 12.1633 0.581978 12.3843 0.692483L14.1984 1.59951C15.25 2.12534 15.7931 3.31292 15.5031 4.45235L14.5998 8.00033ZM7 10.5878V19.0003H18.1606L21 12.1047V10.0003H14.5998C13.2951 10.0003 12.3398 8.77128 12.6616 7.50691L13.5649 3.95894C13.6229 3.73105 13.5143 3.49353 13.3039 3.38837L12.4954 2.98418L7.93791 9.43913C7.68015 9.80424 7.36818 10.2236 7 10.5878ZM5 11.0003H3V19.0003H5V11.0003Z" />
    </svg>
  );
}

function IconThumbDown(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M9.40017 15.9997H3C1.89543 15.9997 1 15.1042 1 13.9997V11.8953C1 11.6341 1.05118 11.3754 1.15064 11.1338L4.24501 3.61891C4.39931 3.24421 4.76451 2.99971 5.16969 2.99971H22C22.5523 2.99971 23 3.44742 23 3.99971V13.9997C23 14.552 22.5523 14.9997 22 14.9997H18.5182C18.1932 14.9997 17.8886 15.1576 17.7012 15.4231L12.2478 23.1483C12.1053 23.3502 11.8367 23.4177 11.6157 23.3072L9.80163 22.4002C8.74998 21.8743 8.20687 20.6867 8.49694 19.5473L9.40017 15.9997ZM17 13.4118V4.99971H5.83939L3 11.8953V13.9997H9.40017C10.7049 13.9997 11.6602 15.2281 11.3384 16.4925L10.4351 20.0405C10.3771 20.2683 10.4857 20.5059 10.6961 20.611L11.5046 21.0152L16.0621 14.5602C16.3199 14.1952 16.6318 13.7757 17 13.4118ZM19 12.9997H21V4.99971H19V12.9997Z" />
    </svg>
  );
}

function IconAttachment(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" {...props}>
      <path d="M14.8287 7.75737L9.1718 13.4142C8.78127 13.8047 8.78127 14.4379 9.1718 14.8284C9.56232 15.219 10.1955 15.219 10.586 14.8284L16.2429 9.17158C17.4144 8.00001 17.4144 6.10052 16.2429 4.92894C15.0713 3.75737 13.1718 3.75737 12.0002 4.92894L6.34337 10.5858C4.39075 12.5384 4.39075 15.7042 6.34337 17.6569C8.29599 19.6095 11.4618 19.6095 13.4144 17.6569L19.0713 12L20.4855 13.4142L14.8287 19.0711C12.095 21.8047 7.66283 21.8047 4.92916 19.0711C2.19549 16.3374 2.19549 11.9053 4.92916 9.17158L10.586 3.51473C12.5386 1.56211 15.7045 1.56211 17.6571 3.51473C19.6097 5.46735 19.6097 8.63317 17.6571 10.5858L12.0002 16.2427C10.8287 17.4142 8.92916 17.4142 7.75759 16.2427C6.58601 15.0711 6.58601 13.1716 7.75759 12L13.4144 6.34316L14.8287 7.75737Z" />
    </svg>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-end">
      <div className="bg-accent max-w-md rounded-[14px] rounded-br-[8px] px-3.5 py-2.5">
        <div className="text-foreground lg:tracking-spacing-tiny-3 tracking-spacing-tiny-2 text-[14px] leading-5 lg:text-[15px] lg:leading-6">{children}</div>
      </div>
    </div>
  );
}

function AssistantMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start">
      <div className="flex-1 space-y-2">
        <div className="text-foreground lg:tracking-spacing-tiny-3 tracking-spacing-tiny-2 px-1 text-[14px] leading-5 lg:text-[15px] lg:leading-6">
          {children}
        </div>
        <div className="flex items-center gap-1.5">
          {[IconCopy, IconThumbUp, IconThumbDown].map((Icon, i) => (
            <button
              key={i}
              type="button"
              className="bg-card hover:bg-muted inline-flex size-6 cursor-pointer items-center justify-center rounded-md p-0 transition-colors duration-200 outline-none"
            >
              <Icon className="text-foreground-soft hover:text-muted-foreground size-4.5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BlockAiChatConversation() {
  return (
    <div className="flex w-full max-w-175 flex-col space-y-3.5 py-6">
      <UserBubble>Hey Spectrum, I have a question for you.</UserBubble>
      <AssistantMessage>Of course, I&apos;m listening, how can I help you?</AssistantMessage>

      <div className="flex justify-end">
        <div
          aria-label="User uploaded image"
          className="size-37 rounded-2xl"
          style={{
            backgroundImage:
              "radial-gradient(at 30% 30%, #e9e2ff 0%, transparent 60%), radial-gradient(at 70% 65%, #ffd8b8 0%, transparent 55%), radial-gradient(at 50% 80%, #b8d5ff 0%, transparent 60%), linear-gradient(135deg, #f5f7ff, #ffe9d6)",
          }}
        />
      </div>
      <UserBubble>What&apos;s the difference between serif and sans-serif fonts?</UserBubble>

      <AssistantMessage>
        Serif fonts have strokes (Times New Roman); sans-serif are clean (Arial). Serif feels traditional for print, sans-serif modern for screens.
      </AssistantMessage>

      <div className="flex justify-end">
        <div className="bg-card border-border flex items-center gap-3 rounded-2xl border py-2.5 pr-4 pl-3">
          <div className="bg-muted flex size-9 items-center justify-center rounded-full">
            <IconAttachment className="text-muted-foreground size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-foreground tracking-spacing-tiny-2 text-sm font-medium">license-agreement.pdf</div>
            <div className="text-muted-foreground text-xs font-medium">PDF</div>
          </div>
        </div>
      </div>
      <UserBubble>What&apos;s the difference between serif and sans-serif fonts?</UserBubble>
    </div>
  );
}
