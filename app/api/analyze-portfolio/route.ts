import { NextRequest, NextResponse } from 'next/server';
import { analyzePortfolioWithLocalLLM } from '@/lib/local-llm';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        // Validate file size (e.g., 10MB limit)
        const maxSizeInBytes = 10 * 1024 * 1024;
        if (file.size > maxSizeInBytes) {
            return NextResponse.json({
                error: 'File too large. Maximum size is 10MB.'
            }, { status: 400 });
        }

        // Basic validation
        const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
        if (!validTypes.includes(file.type)) {
            return NextResponse.json({
                error: 'Invalid file type. Please upload a JPG, PNG, or WebP image.'
            }, { status: 400 });
        }

        // Convert File to Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        console.log('Starting Local LLM analysis...');
        const insights = await analyzePortfolioWithLocalLLM(buffer, file.type);
        console.log('Local LLM analysis complete.');

        return NextResponse.json(insights);

    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json({
            error: 'Failed to analyze portfolio. Please try again.'
        }, { status: 500 });
    }
}
