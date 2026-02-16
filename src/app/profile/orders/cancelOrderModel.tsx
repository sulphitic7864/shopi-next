import React from "react";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalContent,
  ModalFooter,
} from "@/shared/Model/Model";
import Radio from "@/shared/Radio/Radio";

interface CancelOrderModelProps {
  show: boolean;
  hide: (arg?: any) => void;
  cancelReasons?: any;
  selectedOrder?: any;
  cancelOrder: (reason: any, refundType: any) => void;
}

const CancelOrderModel: React.FC<CancelOrderModelProps> = ({
  show,
  hide,
  cancelReasons,
  selectedOrder,
  cancelOrder,
}) => {
  const [selectedReason, setSelectedReason] = React.useState<number | null>(
    null
  );
  const [refundType, setRefundType] = React.useState("");
  return (
    <div>
      {/* now model will use here */}
      <Modal
        open={show}
        onClose={hide}
        className="bg-white rounded-lg shadow-lg w-3/4"
      >
        <div className="">
          <ModalHeader className="text-gray-300">
            <div className="text-center">
              <ModalTitle>Cancel Order</ModalTitle>
            </div>
          </ModalHeader>
          <ModalContent>
            <div className="">
              {cancelReasons &&
                cancelReasons?.map((reason: any, index: number) => (
                  <Radio
                    key={index}
                    label={reason?.reason_en}
                    defaultChecked={selectedReason === reason?.id}
                    onChange={() => setSelectedReason(reason?.id)}
                    name="cancelReason"
                    id={reason?.id}
                    sizeClassName="h-5 w-5"
                    className="mb-2"
                  />
                ))}
            </div>
            <hr className="text-neutral-200 mt-8 w-1/20 mx-auto" />
            {selectedOrder?.delv_type !== "CASH_ON_DELIVERY" && (
              <div className="flex mt-5 gap-5">
                <Radio
                  label="Refund to Bank"
                  name="refundOption"
                  id="bank"
                  sizeClassName="h-5 w-5"
                  defaultChecked={refundType === "bank"}
                  onChange={() => setRefundType("bank")}
                />
                <Radio
                  label="Refund to Wallet"
                  name="refundOption"
                  id="wallet"
                  sizeClassName="h-5 w-5"
                  defaultChecked={refundType === "wallet"}
                  onChange={() => setRefundType("wallet")}
                />
              </div>
            )}
          </ModalContent>

          <p className="text-neutral-500 text-center mt-10">
            Are you sure you want to cancel this order ?
          </p>
          {/* <ModalFooter> */}

          <div className="flex flex-col mt-4 space-y-3 items-center mb-5">
            <button
              className="bg-secondary/30 text-secondary px-4 py-2 rounded w-48"
              onClick={() => {
                cancelOrder(selectedReason ?? "", refundType ?? "");
              }}
              // disabled={!selectedReason || !refundType}
            >
              Yes, Cancel Order
            </button>

            <button
              className="bg-secondary/10 text-gray-700 px-4 py-2 rounded w-48"
              onClick={() => hide()}
            >
              No, Keep Order
            </button>
          </div>
        </div>

        {/* </ModalFooter> */}
      </Modal>
    </div>
  );
};

export default CancelOrderModel;
