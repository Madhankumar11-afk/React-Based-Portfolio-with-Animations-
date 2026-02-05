import { NextResponse } from 'next/server'
export async function POST(request) {
    try {
        const body = await request.json()
        const { name, email, message } = body

        // Here you would typically integrate with a database or email service
        // For now, we'll log it and return success
        console.log('Contact form submission:', { name, email, message })

        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        return NextResponse.json({ message: 'Success' }, { status: 200 })
    } catch (error) {
        return NextResponse.json({ message: 'Error' }, { status: 500 })
    }
}
