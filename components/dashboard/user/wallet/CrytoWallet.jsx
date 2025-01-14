import ArrowIcon from '@/components/icons/ArrowIcon'
import EyeIcon from '@/components/icons/EyeIcon'
import React, { useEffect, useState } from 'react'
import CryptoWalletDropdown from './CryptoWalletDropdown'
import { selectCryptoCurrency } from '@/redux/features/generalSlice'
import { useDispatch, useSelector } from 'react-redux'
import usersService from '@/services/usersService'
import { getFormattedCoin } from '@/utils/formatCoin'
import { handleWalletError } from '@/utils/handleWalletError'
import { fetchWallet } from '@/redux/features/walletSlice'
import { EyeSlashIcon } from '@heroicons/react/24/outline'

const CrytoWallet = ({ token }) => {

  const cryptos = useSelector(selectCryptoCurrency)
  const [walletData, setWalletData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(false)
  const [showBalance, setShowBalance] = useState(true);

  const dispatch = useDispatch()

  const fetchWalletData = async ({ symbol, token }) => {
    setError(null)
    setLoading(true)
    try {
      const response = await usersService.getOrCreateWallet(symbol, token)
      setWalletData(response?.data);
      dispatch(fetchWallet())
    } catch (error) {
      const errorMessage = handleWalletError(error);
      setError(errorMessage);
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (cryptos && cryptos.length > 0 && cryptos[0]?.symbol && token) {
      fetchWalletData({ symbol: cryptos[0].symbol, token })
    } else {
      console.log('Cryptos are not yet available, waiting for data...')
    }
  }, [cryptos, token])

  // HANDLE FETCH WALLET
  const handleCryptoSelection = async (crypto) => {
    setSelected(true)
    fetchWalletData({ symbol: crypto?.symbol, token })
  }

  useEffect(() => {
    const savedVisibility = localStorage.getItem('cryptoBalanceVisible')
    setShowBalance(savedVisibility === 'true')
  }, [])

  const toggleBalanceVisibility = () => {
    const newVisibility = !showBalance
    setShowBalance(newVisibility)
    localStorage.setItem('cryptoBalanceVisible', newVisibility)
  }

  return (
    <div className="space-y-2 bg-white tracking-tight relative flex flex-col w-full p-5  rounded-lg bg-clip-border ">

      <div className="flex items-center justify-between">

        <h2 className='uppercase text-xs text-gray-500'>
          Crypto Wallet
          <span className='text-[11.5px] pl-1 text-primary'>(Select to create/view wallet) </span>
        </h2>

        <div onClick={toggleBalanceVisibility} className="cursor-pointer">
          {showBalance ? (
            <EyeSlashIcon className="text-primary w-5 h-5" />
          ) : (
            <EyeIcon color="#8E48EF" height={23} width={23} />
          )}
        </div>
      </div>

      {cryptos && cryptos.length > 0 ? (
        <CryptoWalletDropdown cryptos={cryptos} onSelectCrypto={handleCryptoSelection} />
      ) : (
        <p className="text-xs text-gray-500">Loading crypto currencies...</p>
      )}

      {selected && loading && (
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-opacity-50 bg-black/50 rounded-lg flex justify-center items-center z-10">

          <div className="animate-spin inline-block size-6 border-[3px] border-current border-t-transparent text-white rounded-full dark:text-blue-500" role="status" aria-label="loading">
            <span className="sr-only">Loading...</span>
          </div>

        </div>
      )}

      <div className="flex items-center gap-x-0.5 pt-2">
        <ArrowIcon color='#47D16C' />
        <h2 className='text-2xl sm:text-3xl font-semibold euclid'>
          <h2 className='text-2xl sm:text-3xl font-semibold euclid'>
            {showBalance ? getFormattedCoin(walletData?.currency, walletData?.amount || 0) : '******'}
          </h2>
        </h2>
      </div>

      {selected && error && !loading && (
        <p className="text-xs text-red-500 mt-2">{error}</p>
      )}

    </div>
  )
}

export default CrytoWallet