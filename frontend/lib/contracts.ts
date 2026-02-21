import { parseUnits } from "viem";

export const SUBSCRIPTION_MANAGER_ADDRESS =
    "0xDa5313733A62170BeAeCc21E7b767103AC639d60";

export const USDC_ADDRESS =
    "0x534b2f3A21130d7a60830c2Df862319e593943A3";

export const USDC_DECIMALS = 6;

export function parseUSDC(amount: string) {
    return parseUnits(amount, USDC_DECIMALS);
}