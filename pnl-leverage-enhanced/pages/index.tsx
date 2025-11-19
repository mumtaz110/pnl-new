import Head from 'next/head'
import dynamic from 'next/dynamic'
import { useState } from 'react'
import Calculator from '../components/Calculator'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Leverage P&L Calculator — Enhanced</title>
        <meta name="description" content="Leverage P&L calculator with liquidation, shorts, fees, and validation." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
        <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-2xl font-bold mb-2">Leverage P&amp;L Calculator — Enhanced</h1>
          <p className="text-sm text-gray-600 mb-4">
            Supports long & short, optional fees, input validation, and estimated liquidation price.
          </p>

          <Calculator />
        </div>
      </main>
    </div>
  )
}
