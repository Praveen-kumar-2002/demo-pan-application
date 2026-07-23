import {
  Download,
  FileText,
  Receipt,
} from "lucide-react";

export default function DownloadCard() {
  return (
    <div className="rounded-3xl border border-blue-200 bg-white p-8 shadow-lg">
      <h3 className="text-2xl font-bold text-blue-900">
        Downloads
      </h3>

      <p className="mt-2 text-blue-900">
        Download your application related documents.
      </p>

      <div className="mt-8 space-y-5">

        <button className="flex w-full items-center justify-between rounded-2xl border border-blue-200 p-5 transition hover:border-blue-600 hover:bg-blue-50">

          <div className="flex items-center gap-4">

            <div className="rounded-xl bg-blue-100 p-3">
              <Receipt className="text-blue-900" size={22} />
            </div>

            <div className="text-left">
              <h4 className="font-semibold text-blue-900">
                Payment Receipt
              </h4>

              <p className="text-sm text-blue-900">
                Download payment receipt
              </p>
            </div>

          </div>

          <Download className="text-blue-900" />

        </button>

        <button className="flex w-full items-center justify-between rounded-2xl border border-blue-200 p-5 transition hover:border-green-600 hover:bg-green-50">

          <div className="flex items-center gap-4">

            <div className="rounded-xl bg-green-100 p-3">
              <FileText className="text-green-600" size={22} />
            </div>

            <div className="text-left">
              <h4 className="font-semibold text-blue-900">
                Acknowledgement
              </h4>

              <p className="text-sm text-blue-900">
                Download acknowledgement
              </p>
            </div>

          </div>

          <Download className="text-green-600" />

        </button>

      </div>
    </div>
  );
}