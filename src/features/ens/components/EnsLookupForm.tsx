/** @jsxImportSource preact */
import { EnsOptions } from "../data/index.ts"
import { useState } from "preact/hooks"
import { namehash } from "ethers"
import styles from "./EnsLookupForm.module.css"
import { getWeb3Provider } from "@features/utils/index.ts"

export const EnsLookupForm = () => {
  const [ensResult, setEnsResult] = useState<
    | {
        ensName: string
        address: string
        hash: string
      }
    | undefined
  >()
  const [isLoading, setIsLoading] = useState(false)
  async function getDropdownAddress(selectedEnsString: string) {
    if (selectedEnsString === "") {
      return
    }
    setIsLoading(true)

    try {
      const result = await getWeb3Provider("ETHEREUM_MAINNET")?.resolveName(selectedEnsString)

      result &&
        setEnsResult({
          ensName: selectedEnsString,
          address: result,
          hash: namehash(selectedEnsString),
        })
    } catch (e) {
      setEnsResult({
        ensName: selectedEnsString,
        address: "Not found",
        hash: "Not found",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <form class={styles.form}>
        <label>Pair:</label>
        <select className={styles.input} onChange={(event) => getDropdownAddress(event.currentTarget.value)}>
          <option value="">Choose Pair</option>
          {EnsOptions.map((option) => (
            <option value={option.value}>{option.label}</option>
          ))}
        </select>
        <label>ENS Name:</label>
        <input className={styles.input} value={isLoading ? "Loading..." : ensResult ? ensResult.ensName : ""} />
        <label>Address:</label>
        <input className={styles.input} value={isLoading ? "Loading..." : ensResult ? ensResult.address : ""} />
        <label>Hash ID:</label>
        <input className={styles.input} value={isLoading ? "Loading..." : ensResult ? ensResult.hash : ""} />
      </form>
    </div>
  )
}
