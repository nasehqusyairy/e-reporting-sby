import { Outlet, type MiddlewareFunction } from "react-router"
import Navbar from "../navbar/navbar"
import { mastersContext } from "~/context"
import { Audit, Category } from "~/.server/model"
import type { ICategory } from "~/models/schema"
import TransitionProgressbar from "../transition-progressbar"
import Breadcrumb from "../breadcrumb"
import Background from "../background"

export const middleware: MiddlewareFunction[] = [
    async ({ context }) => {
        const categories = await Category.query().where({ hidden: false }).get()
        const categoryLookup = categories.reduce((prev, curr) => {
            prev[curr.id] = curr
            return prev
        }, {} as Record<string, ICategory>)

        context.set(mastersContext, {
            years: await Audit.query().where({ hidden: false }).distinct('year').get() as number[],
            categories,
            categoryLookup
        })
    }
]

export default () => {
    return (
        <Background>
            <TransitionProgressbar />
            <Navbar />
            <div className="mx-auto px-4 py-8 container">
                <Breadcrumb />
                <Outlet />
            </div>
        </Background>
    )
}