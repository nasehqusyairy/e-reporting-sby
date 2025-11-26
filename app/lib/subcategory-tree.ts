import type { IActivity, IExpense, IProgram, ISubCategory } from "~/models/schema";

export function subcategoryTree(
    subcategories: ISubCategory[],
    programs: IProgram[],
    activities: IActivity[],
    expenses: IExpense[]
) {
    // -----------------------------------------
    // 1. Build lookup table
    // -----------------------------------------

    // Program → berdasarkan subcategory
    const programsBySub: Record<string, IProgram[]> = {};
    for (const p of programs) {
        if (!programsBySub[p.subcategory_id]) {
            programsBySub[p.subcategory_id] = [];
        }
        programsBySub[p.subcategory_id].push(p);
    }

    // Activity → berdasarkan program
    const activitiesByProgram: Record<string, IActivity[]> = {};
    for (const a of activities) {
        if (!activitiesByProgram[a.program_id]) {
            activitiesByProgram[a.program_id] = [];
        }
        activitiesByProgram[a.program_id].push(a);
    }

    // Expense → berdasarkan activity
    const expensesByActivity: Record<string, IExpense[]> = {};
    for (const e of expenses) {
        if (!expensesByActivity[e.activity_id]) {
            expensesByActivity[e.activity_id] = [];
        }
        expensesByActivity[e.activity_id].push(e);
    }

    // -----------------------------------------
    // 2. Build tree WITHOUT filtering
    // -----------------------------------------

    const results = [];

    for (const sub of subcategories) {
        const subPrograms = programsBySub[sub.id] || [];

        const programNodes = subPrograms.map(program => {
            const progActivities = activitiesByProgram[program.id] || [];

            const activityNodes = progActivities.map(activity => {
                const actExpenses = expensesByActivity[activity.id] || [];

                return {
                    id: activity.id,
                    code: activity.code,
                    description: activity.description,
                    expenses: actExpenses.map(e => ({
                        id: e.id,
                        code: e.code,
                        description: e.description,
                        target: e.target,
                        realization: e.realization
                    }))
                };
            });

            return {
                id: program.id,
                code: program.code,
                description: program.description,
                activities: activityNodes
            };
        });

        results.push({
            id: sub.id,
            description: sub.description,
            programs: programNodes
        });
    }

    return results;
}

