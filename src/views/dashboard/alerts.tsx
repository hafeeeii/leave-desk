import { Card, CardContent, CardHeader } from '@/components/ui/card'
import React from 'react'

const Alerts = () => {
  return (
         <Card className="w-[40%]">
        <CardHeader className="font-semibold">
          <div className="flex gap-2 items-center">
            <Users className="size-4" />
            <p>Who's on Leave Today</p>
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          {leaveList.map((i, idx) => (
            <div key={idx} className="flex justify-between ">
              <div className="flex gap-2 items-center">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <h5>{i.name}</h5>
              </div>
              <Badge>{i.leaveType}</Badge>
            </div>
          ))}
          <div className="flex justify-end">
            <Button variant={"ghost"} size={"xs"}>
              View Calendar <ArrowRight className="size-3" />{" "}
            </Button>
          </div>
        </CardContent>
      </Card>
  )
}

export default Alerts