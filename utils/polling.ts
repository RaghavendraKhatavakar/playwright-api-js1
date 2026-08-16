export async function poll (
                            action: () => Promise<boolean>,
                            maxAttempts: number,
                            intervalMs: number): Promise<void> {
                        
    for(let attempt =1; attempt<= maxAttempts; attempt++) {
        const success = await action();

        if(success) {
            return;
        }

        if(attempt < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, intervalMs));
        }
    }

    throw new Error(`Polling time maximum attempts: ${maxAttempts}`);
    
}