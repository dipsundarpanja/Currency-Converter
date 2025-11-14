import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "usd",
  amountDisabled = false,
  CurrencyDisabled = false,
  className = "",
}) {
  const id = useId();
  return (
    <>
      <div
        className={`bg-white rounded-lg text-sm flex items-center justify-between gap-4 p-3 ${className}`}
      >
        <div className="w-1/2">
          <label htmlFor={id} className="text-gray-500 block mb-1">
            {label}
          </label>
          <input
            id={id}
            type="number"
            className="outline-none w-full bg-transparent py-2 px-3 rounded-md border border-gray-200"
            placeholder="Amount"
            value={amount}
            onChange={(e) => {
              onAmountChange && onAmountChange(Number(e.target.value));
            }}
            disabled={amountDisabled}
          />
        </div>
        <div className="w-1/2 flex flex-col items-end">
          <p className="text-gray-500 mb-1">Currency Type</p>
          <select
            className="rounded-md px-2 py-2 bg-gray-100 cursor-pointer outline-none w-28 text-sm"
            value={selectedCurrency}
            onChange={(e) => {
              onCurrencyChange && onCurrencyChange(e.target.value);
            }}
            disabled={CurrencyDisabled}
          >
            {currencyOptions.map((currency) => (
              <option key={currency} value={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
}

export default InputBox;
