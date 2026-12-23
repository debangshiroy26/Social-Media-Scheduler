import {
  AlertCircleIcon,
  CheckCircleIcon,
  PlusIcon,
  UnplugIcon,
} from "lucide-react";
import { PLATFORMS } from "../assets/assets";

interface AccountListProps {
  accounts: any[];
  onDisconnect: (accountId: string) => Promise<void>;
}

const AccountList = ({ accounts, onDisconnect }: AccountListProps) => {
  const handleDisconnect = async (accountId: string) => {
    const confirm = window.confirm(
      "Are you sure you want to disconnect this account?",
    );
    if (!confirm) return;
    await onDisconnect(accountId);
  };
  if (accounts.length === 0) {
    return (
      <div className="bg-surface rounded-3xl border-2 border-dashed border-fg/10 flex flex-col items-center justify-center py-20 px-6">
        <div className="size-14 bg-fg/5 rounded-2xl flex items-center justify-center mb-4 border border-fg/10">
          <PlusIcon className="size-6 text-muted" />
        </div>
        <p className="text-fg text-lg font-medium">No accounts connected</p>
        <p className="text-sm text-muted mt-1 max-w-xs text-center">
          Connect your first social platform to start scheduling and automating
          your content.
        </p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {accounts.map((account, index) => {
        const meta = PLATFORMS.find((p) => p.id === account.platform);
        if (!meta) return null;
        return (
          <div
            key={index}
            className="group bg-surface border border-fg/5 rounded-3xl p-5 flex items-center gap-4 card-hover transition-all"
          >
            <div className="size-12 bg-fg/5 border border-fg/10 rounded-xl flex items-center justify-center shrink-0">
              <meta.icon className="size-6 text-fg" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-fg truncate">{account.handle}</div>
              <div className="text-sm text-muted mt-0.5">{meta.name}</div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {account.status === "connected" ? (
                <>
                  <CheckCircleIcon className="size-4 text-success" />
                  <span className="text-xs text-success">Connected</span>
                </>
              ) : (
                <>
                  <AlertCircleIcon className="size-4 text-warning" />
                  <span className="text-xs text-warning">Disconnected</span>
                </>
              )}
            </div>
            <button
              onClick={() => handleDisconnect(account._id)}
              title="Disconnect account"
              className="ml-2 p-1.5 rounded-full text-fg/20 group-hover:text-danger hover:bg-danger/10 transition-all"
            >
              <UnplugIcon className="size-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default AccountList;
