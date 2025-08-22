export async function checkWebsite(url: string): Promise<{ isUp: boolean; responseTime: number }> {
  const startTime = performance.now();
  
  try {
    const response = await fetch(url, {
      mode: 'no-cors', // This is required for cross-origin requests
      cache: 'no-cache',
    });
    
    const endTime = performance.now();
    const responseTime = Math.round(endTime - startTime);

    return {
      isUp: true,
      responseTime,
    };
  } catch (error) {
    const endTime = performance.now();
    const responseTime = Math.round(endTime - startTime);
    
    return {
      isUp: false,
      responseTime,
    };
  }
}