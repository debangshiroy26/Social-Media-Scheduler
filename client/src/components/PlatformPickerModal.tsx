import { CheckCircleIcon, ExternalLinkIcon, XIcon } from "lucide-react";
import { createPortal } from "react-dom";
import { PLATFORMS } from "../assets/assets";

interface PlatformPickerModalProps {
  connectedIds: string[];
  connecting: string | null;
  onClose: () => void;
  onConnect: (platformId: string) => void;
}

const PlatformPickerModal = ({
  connectedIds,
  connecting,
  onClose,
  onConnect,
}: PlatformPickerModalProps) => {
  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface text-fg rounded-3xl shadow-2xl w-full max-w-md border border-fg/10 max-h-[90vh] overflow-y-auto overscroll-contain animate-reveal"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-fg/5">
          <h3 className="text-fg font-medium">Choose a Platform</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-fg/10 text-muted hover:text-fg transition-colors"
          >
            <XIcon className="size-4" />
          </button>
        </div>

        {/* Platform list */}
        <div className="p-6 flex flex-col gap-2">
          {PLATFORMS.map((p) => {
            const isConnected = connectedIds.includes(p.id);
            const isConnecting = connecting === p.id;
            return (
              <button
                key={p.id}
                disabled={isConnected || isConnecting}
                onClick={() => onConnect(p.id)}
                className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all ${isConnected ? "border-success/20 bg-success/5 cursor-default" : "border-fg/5 bg-fg/[0.03] hover:border-fg/15 hover:bg-fg/5 cursor-pointer"} ${isConnecting && "opacity-60"}`}
              >
                {/* Icon */}
                <div className="p-2">
                  <p.icon
                    className={`size-5 ${isConnected ? "text-success" : "text-fg"}`}
                  />
                </div>
                {/* Label */}
                <div className="flex-1 min-w-0">
                  <div
                    className={`text-sm ${isConnected ? "text-success" : "text-fg"}`}
                  >
                    {p.name}
                  </div>
                  <div className="text-xs text-muted truncate">
                    {isConnected ? "Already connected" : p.description}
                  </div>
                </div>

                {/* Status */}
                {isConnected && (
                  <CheckCircleIcon className="size-4 text-success shrink-0" />
                )}
                {isConnecting && (
                  <div className="size-4 border-2 border-fg border-t-transparent rounded-full animate-spin shrink-0" />
                )}
                {!isConnected && !isConnecting && (
                  <ExternalLinkIcon className="size-3.5 text-muted shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default PlatformPickerModal;
