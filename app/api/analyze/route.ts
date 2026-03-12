import OpenAI from 'openai';
import { parseFile } from '@/lib/parseFile';
import { ANALYZE_PROMPT } from '@/lib/prompts';



export async function POST(req: Request) {

    const client = new OpenAI({
        baseURL: 'https://openrouter.ai/api/v1',
        apiKey: process.env.OPENROUTER_API_KEY,
    });

    try {
        const formData = await req.formData();
        const resumeFile = formData.get('resume') as File | null;
        const jdFile = formData.get('jdFile');
        const jdText = formData.get('jdText') as string || '';

        if (!resumeFile) {
            return Response.json({ error: 'Resume is required' }, { status: 400 });
        }

        const resumeText = await parseFile(resumeFile);

        let jobDescription = jdText;
        if (jdFile instanceof File) {
            jobDescription = await parseFile(jdFile);
        }

        if (!jobDescription.trim()) {
            return Response.json({ error: 'Job description is required' }, { status: 400 });
        }

        const message = await client.chat.completions.create({
            model: 'anthropic/claude-haiku-4-5',
            max_tokens: 1500,
            messages: [{
                role: 'user',
                content: ANALYZE_PROMPT(resumeText, jobDescription)
            }]
        });
        const raw = message.choices[0].message.content ?? '';
        const cleaned = raw.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
        const result = JSON.parse(cleaned);

        return Response.json(result);

    } catch (err) {
        console.error('Analyze error:', err);
        return Response.json({ error: 'Analysis failed' }, { status: 500 });
    }
}