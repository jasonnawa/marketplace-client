import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import type { ProductQueryParams } from "@/api/products"
import { useGetProducts } from "@/api/hooks/product-queries"
import { useProductStore } from "@/api/stores/product-store"
import { allCategories } from "@/api/products"
import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
} from "@/components/ui/collapsible"
import { ChevronDown, ChevronUp } from "lucide-react"
import { useState } from "react"
import * as Slider from "@radix-ui/react-slider"


export default function ProductFilters() {
    
    const [open, setOpen] = useState(false)
    const paginationQuery: ProductQueryParams = useProductStore((state) => state.paginationQuery)
    const setPaginationQuery = useProductStore((state) => state.setPaginationQuery)
    const { mutate: fetchProducts, isPending } = useGetProducts()

    // Handle category toggle
    const handleCategoryToggle = (category: string, checked: boolean | string) => {
        if (typeof checked === "string") {
            checked = false
        }
        const currentCategories = paginationQuery.category ?? []
        let newCategories: string[]

        if (checked) {
            newCategories = [...currentCategories, category]
        } else {
            newCategories = currentCategories.filter((c) => c !== category)
        }

        setPaginationQuery({ ...paginationQuery, category: newCategories, page: 1 })
    }

    // Handle price range change
    const handlePriceRangeChange = (min: number, max: number) => {
        setPaginationQuery({ ...paginationQuery, minPrice: min, maxPrice: max, page: 1 })
    }

    // Apply filters
    const handleApplyFilters = () => {
        fetchProducts(paginationQuery)
    }

    const clearFilters = () => {
        setPaginationQuery({
            ...paginationQuery,
            category: [],
            minPrice: 0,
            maxPrice: 10000000,
            search: "",
            page: 1,
        })
        fetchProducts({ page: 1, limit: 10, minPrice: 0, maxPrice: 10000000, category: [], search: "" })
    }
    return (
        <div className="p-4 border rounded-lg shadow-sm bg-white space-y-4">
            {/* Category Filter */}
            <div>
                <Button variant="outline" className="w-full mb-2 bg-red-100" onClick={clearFilters}>
                    Clear Filters
                </Button>
            </div>
            <div>
                <Collapsible open={open} onOpenChange={setOpen}>
                    <CollapsibleTrigger asChild>
                        <Button variant="outline" className="w-full justify-between">
                            {paginationQuery.category?.length > 0
                                ? `${paginationQuery.category.length} selected`
                                : "Select categories"}
                            {open ? (
                                <ChevronUp className="ml-2 h-4 w-4" />
                            ) : (
                                <ChevronDown className="ml-2 h-4 w-4" />
                            )}
                        </Button>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="mt-2 space-y-2 border rounded-md p-2 max-h-64 overflow-y-auto">
                        {allCategories.map((cat) => (
                            <div key={cat} className="flex items-center space-x-2">
                                <Checkbox
                                    id={cat}
                                    checked={paginationQuery.category?.includes(cat) ?? false}
                                    onCheckedChange={(checked) => handleCategoryToggle(cat, checked)}
                                />
                                <label
                                    htmlFor={cat}
                                    className="text-sm font-medium leading-none cursor-pointer"
                                >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </label>
                            </div>
                        ))}
                    </CollapsibleContent>
                </Collapsible>
            </div>

            {/* Price Range Filter */}
            <div>
                <label className="block mb-2 font-medium">
                    Price Range: ${paginationQuery.minPrice ?? 0} - ${paginationQuery.maxPrice ?? 1000}
                </label>
                <Slider.Root
                    min={0}
                    max={10000}
                    step={10}
                    value={[
                        paginationQuery.minPrice ?? 0,
                        paginationQuery.maxPrice ?? 1000,
                    ]}
                    onValueChange={(val: number[]) => handlePriceRangeChange(val[0], val[1])}
                    className="relative flex items-center w-full h-5"
                >
                    {/* Track */}
                    <Slider.Track className="relative h-1 bg-gray-200 rounded-full grow">
                        <Slider.Range className="absolute h-full bg-blue-500 rounded-full" />
                    </Slider.Track>

                    {/* Thumbs */}
                    <Slider.Thumb className="block w-4 h-4 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <Slider.Thumb className="block w-4 h-4 bg-white border border-gray-300 rounded-full shadow hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </Slider.Root>
            </div>

            {/* Apply Filters Button */}
            <Button disabled={isPending} onClick={handleApplyFilters} className="w-full">
                {isPending ? "Searching..." : "Apply Filters"}
            </Button>
        </div>
    )
}
