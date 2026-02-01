import React from 'react'

export default function About(){
  return (
    <div className="container mx-auto my-8 p-4">
      <div className="mx-auto max-w-3xl bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-3">About iTask</h2>
        <p className="text-gray-700 mb-4">iTask is a minimal, focused todo application built to help you organize tasks quickly. It demonstrates a React frontend with an Express + MongoDB backend.</p>
        <p className="text-gray-600">Features:</p>
        <ul className="list-disc list-inside text-gray-600">
          <li>Title, description and status for tasks</li>
          <li>Responsive design and subtle animations</li>
          <li>REST API powered by Express and MongoDB</li>
        </ul>
      </div>
    </div>
  )
}
